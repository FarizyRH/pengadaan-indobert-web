# Cara Menjalankan Backend (Windows)

Karena path instalasi Anda mengandung spasi (`Semester 6`), perintah PowerShell dapat gagal jika tidak diapit tanda kutip (`"`). Ikuti panduan ini untuk menjalankan backend dengan aman.

## 1. Buka Terminal (PowerShell) dan Masuk ke Folder Backend
```powershell
cd "c:\Personal\Semester 6\NLP\pengadaan-indobert-web\backend"
```

## 2. Buat Virtual Environment (Opsional, jika belum)
```powershell
python -m venv .venv
```

## 3. Instal Requirements
Karena ada spasi di path, gunakan tanda `&` dan kutip untuk mengeksekusi pip melalui python di dalam venv, ATAU aktifkan venv terlebih dahulu.

**Cara Paling Aman:**
```powershell
& ".\.venv\Scripts\python.exe" -m pip install -r requirements.txt
```

Atau (dengan aktivasi venv):
```powershell
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```
*(Catatan: Jika `Activate.ps1` gagal karena Execution Policy, jalankan `Set-ExecutionPolicy Unrestricted -Scope CurrentUser` terlebih dahulu).*

## 4. Jalankan Server FastAPI
Gunakan python dari dalam `.venv` untuk menjalankan uvicorn:

```powershell
& ".\.venv\Scripts\python.exe" -m uvicorn main:app --reload --port 8000
```

Atau jika venv sudah aktif (muncul `(.venv)` di terminal):
```powershell
uvicorn main:app --reload --port 8000
```

API akan berjalan di `http://127.0.0.1:8000`.
Anda dapat melihat dokumentasi interaktif API di `http://127.0.0.1:8000/docs`.
