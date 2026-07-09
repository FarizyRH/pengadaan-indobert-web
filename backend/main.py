import os
import csv
import json
import traceback
import datetime
from contextlib import asynccontextmanager
from typing import Dict, Any, List

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

import torch
from transformers import AutoTokenizer, AutoModelForSequenceClassification

# ----------------- PATHS & GLOBALS -----------------
MODEL_DIR = os.path.join(os.path.dirname(__file__), "model", "indobert_pengadaan")
DATA_FILE = os.path.join(os.path.dirname(__file__), "data", "dataset_gabungan.csv")

# Global variables to store model and cached dashboard data
model = None
tokenizer = None
dashboard_cache = None

# ----------------- PYDANTIC SCHEMAS -----------------
class PredictRequest(BaseModel):
    jenisPengadaan: str = Field(default="")
    metode: str = Field(default="")
    paket: str = Field(default="")
    uraianPekerjaan: str = Field(default="")
    spesifikasiPekerjaan: str = Field(default="")
    pagu: float = Field(default=0.0)
    sumberDana: str = Field(default="")
    isUMKM: str = Field(default="")
    dalamNegeri: str = Field(default="")
    volumePekerjaan: str = Field(default="")
    ownerType: str = Field(default="")
    lembaga: str = Field(default="")
    satker: str = Field(default="")
    lokasi: str = Field(default="")
    pemilihanDate: str = Field(default="")

# ----------------- UTILS & PREPROCESSING -----------------
def get_pagu_kategori(pagu: float) -> str:
    if pagu <= 100_000_000:
        return "sangat_kecil"
    elif pagu <= 500_000_000:
        return "kecil"
    elif pagu <= 1_000_000_000:
        return "sedang"
    elif pagu <= 5_000_000_000:
        return "besar"
    else:
        return "sangat_besar"

def safe_str(val: str) -> str:
    val = str(val).strip()
    return val if val else "Tidak diketahui"

def format_input(data: PredictRequest) -> str:
    # Ekstrak tahun dan bulan dari pemilihanDate
    tahun_pemilihan = "Tidak diketahui"
    bulan_pemilihan = "Tidak diketahui"
    try:
        # Format date bisa YYYY-MM-DD
        if data.pemilihanDate:
            dt = datetime.datetime.strptime(data.pemilihanDate, "%Y-%m-%d")
            tahun_pemilihan = str(dt.year)
            bulan_pemilihan = str(dt.month)
    except Exception:
        pass

    pagu_kategori = get_pagu_kategori(data.pagu)

    # Urutan fitur berdasarkan PRD
    features = [
        safe_str(data.jenisPengadaan),
        safe_str(data.metode),
        safe_str(data.paket),
        safe_str(data.uraianPekerjaan),
        safe_str(data.spesifikasiPekerjaan),
        pagu_kategori,
        safe_str(data.sumberDana),
        safe_str(data.isUMKM),
        safe_str(data.dalamNegeri),
        safe_str(data.volumePekerjaan),
        safe_str(data.ownerType),
        safe_str(data.lembaga),
        safe_str(data.satker),
        safe_str(data.lokasi),
        tahun_pemilihan,
        bulan_pemilihan
    ]
    
    return " | ".join(features)

def load_dashboard_data_to_cache():
    global dashboard_cache
    json_path = os.path.join(os.path.dirname(__file__), "dashboard_summary.json")
    if not os.path.exists(json_path):
        print(f"[Warning] Dashboard JSON not found at {json_path}")
        dashboard_cache = {
            "total_data": 0,
            "label_distribution": {"low": 0, "med": 0, "high": 0, "absurd": 0},
            "jenis_pengadaan_distribution": {},
            "metode_distribution": {},
            "pagu_summary": {"mean": 0, "median": 0, "max": 0},
            "sample_data": []
        }
        return

    print("Loading dashboard summary from JSON...")
    try:
        with open(json_path, mode='r', encoding='utf-8') as f:
            dashboard_cache = json.load(f)
        print("Dashboard data loaded successfully!")
    except Exception as e:
        print(f"Error loading dashboard JSON: {e}")
        traceback.print_exc()

# ----------------- LIFESPAN & APP INIT -----------------
@asynccontextmanager
async def lifespan(app: FastAPI):
    global model, tokenizer
    
    # Load Model & Tokenizer
    print(f"Loading model from {MODEL_DIR}...")
    try:
        tokenizer = AutoTokenizer.from_pretrained(MODEL_DIR)
        model = AutoModelForSequenceClassification.from_pretrained(MODEL_DIR)
        model.eval()  # Set to evaluation mode
        print("Model loaded successfully!")
    except Exception as e:
        print(f"Failed to load model: {e}")
        # Note: We don't raise error here so the app can still run and serve dashboard/healthcheck
    
    # Load Dashboard Cache
    load_dashboard_data_to_cache()
    
    yield
    
    # Clean up (if necessary)
    print("Shutting down...")

app = FastAPI(title="IndoBERT Pengadaan API", lifespan=lifespan)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins for development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ----------------- ENDPOINTS -----------------
@app.get("/")
def read_root():
    return {"message": "API IndoBERT Pengadaan aktif"}

@app.get("/dashboard")
def get_dashboard():
    if dashboard_cache is None:
        raise HTTPException(status_code=503, detail="Dashboard data is still loading or failed to load")
    return dashboard_cache

@app.post("/predict")
def predict(request: PredictRequest):
    if model is None or tokenizer is None:
        raise HTTPException(status_code=503, detail="Model is not loaded on the server")
        
    try:
        input_text = format_input(request)
        
        # Tokenize
        inputs = tokenizer(
            input_text, 
            return_tensors="pt", 
            truncation=True, 
            padding=True, 
            max_length=512
        )
        
        # Inference
        with torch.no_grad():
            outputs = model(**inputs)
            logits = outputs.logits
            
        # Softmax probabilities
        probabilities = torch.nn.functional.softmax(logits, dim=1)[0].tolist()
        
        # Assumed label mapping based on IndoBERT typical output (adjust index if necessary)
        # Assuming model outputs matches this order: 0: low, 1: med, 2: high, 3: absurd
        # According to PRD, target class are low, med, high, absurd
        classes = ["low", "med", "high", "absurd"]
        max_idx = int(torch.argmax(logits, dim=1)[0])
        predicted_label = classes[max_idx]
        confidence = probabilities[max_idx]
        
        # Interpretations based on PRD
        interpretations = {
            "low": "Data pengadaan cenderung wajar berdasarkan pola yang dipelajari model.",
            "med": "Data pengadaan memiliki indikasi ketidakwajaran sedang dan perlu pemeriksaan lebih lanjut.",
            "high": "Data pengadaan memiliki indikasi ketidakwajaran tinggi dan sebaiknya diprioritaskan untuk evaluasi.",
            "absurd": "Data pengadaan sangat tidak wajar berdasarkan pola model dan memerlukan peninjauan lebih lanjut."
        }
        
        risk_levels = {
            "low": "Risiko rendah",
            "med": "Risiko sedang",
            "high": "Risiko tinggi",
            "absurd": "Sangat tidak wajar"
        }
        
        return {
            "predicted_label": predicted_label,
            "risk_level": risk_levels.get(predicted_label, ""),
            "confidence": round(confidence, 4),
            "probabilities": {
                "low": round(probabilities[0], 4),
                "med": round(probabilities[1], 4),
                "high": round(probabilities[2], 4),
                "absurd": round(probabilities[3], 4)
            },
            "interpretation": interpretations.get(predicted_label, ""),
            "model_input_text": input_text
        }
        
    except Exception as e:
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"Prediction error: {str(e)}")
