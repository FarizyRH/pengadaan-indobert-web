import React, { useState } from 'react';
import { Loader2, Send } from 'lucide-react';
import ResultCard from '../components/ResultCard';

const Prediction = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    setError(null);

    const form = e.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    
    // Konversi pagu menjadi angka
    if (data.pagu) {
      data.pagu = parseFloat(data.pagu);
    }

    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
      const response = await fetch(`${API_URL}/predict`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'ngrok-skip-browser-warning': 'true',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error(`Error: ${response.status} - ${response.statusText}`);
      }

      const responseData = await response.json();
      setResult(responseData);
    } catch (err) {
      console.error(err);
      setError("Gagal terhubung ke backend. Pastikan server backend FastAPI sudah berjalan di port 8000.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 pb-12 animate-in fade-in duration-500">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-navy-900">Prediksi Ketidakwajaran</h2>
        <p className="text-slate-500 mt-2">Masukkan data paket pengadaan untuk melihat indikasi awal kewajaran menggunakan model IndoBERT.</p>
      </div>

      <div className="grid grid-cols-1 gap-8">
        <div className="glass-card p-6 md:p-8">
          {error && (
            <div className="mb-6 p-4 bg-rose-50 text-rose-700 border border-rose-200 rounded-xl">
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Nama Paket</label>
                <textarea name="paket" required rows="2" className="input-field resize-none" placeholder="Contoh: Belanja Kawat/Faksimili/Internet"></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Uraian Pekerjaan</label>
                <textarea name="uraianPekerjaan" required rows="2" className="input-field resize-none" placeholder="Contoh: Pengadaan layanan internet kantor"></textarea>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Jenis Pengadaan</label>
                <select name="jenisPengadaan" required className="input-field">
                  <option value="">Pilih Jenis</option>
                  <option value="Barang">Barang</option>
                  <option value="Pekerjaan Konstruksi">Pekerjaan Konstruksi</option>
                  <option value="Jasa Konsultansi">Jasa Konsultansi</option>
                  <option value="Jasa Lainnya">Jasa Lainnya</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Metode Pengadaan</label>
                <select name="metode" required className="input-field">
                  <option value="">Pilih Metode</option>
                  <option value="Tender">Tender</option>
                  <option value="E-Purchasing">E-Purchasing</option>
                  <option value="Pengadaan Langsung">Pengadaan Langsung</option>
                  <option value="Penunjukan Langsung">Penunjukan Langsung</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Pagu Anggaran (Rp)</label>
                <input name="pagu" required type="number" min="0" className="input-field" placeholder="Contoh: 500000000" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Spesifikasi Pekerjaan</label>
              <textarea name="spesifikasiPekerjaan" required rows="3" className="input-field resize-none" placeholder="Contoh: Internet dedicated 100 Mbps termasuk instalasi dan maintenance"></textarea>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Sumber Dana</label>
                <select name="sumberDana" required className="input-field">
                  <option value="">Pilih Sumber Dana</option>
                  <option value="APBN">APBN</option>
                  <option value="APBD">APBD</option>
                  <option value="BUMN/BUMD">BUMN/BUMD</option>
                  <option value="Lainnya">Lainnya</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Produk Dalam Negeri</label>
                <select name="dalamNegeri" required className="input-field">
                  <option value="">Pilih</option>
                  <option value="Ya">Ya</option>
                  <option value="Tidak">Tidak</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Usaha Mikro/Kecil (UMKM)</label>
                <select name="isUMKM" required className="input-field">
                  <option value="">Pilih</option>
                  <option value="Ya">Ya</option>
                  <option value="Tidak">Tidak</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Volume Pekerjaan</label>
                <input name="volumePekerjaan" required type="text" className="input-field" placeholder="Contoh: 1 paket" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Tanggal Pemilihan</label>
                <input name="pemilihanDate" required type="date" className="input-field" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Jenis Pemilik (Owner Type)</label>
                <input name="ownerType" required type="text" className="input-field" placeholder="Contoh: Pemerintah Daerah" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Nama Lembaga</label>
                <input name="lembaga" required type="text" className="input-field" placeholder="Contoh: DPRD" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Lokasi</label>
                <input name="lokasi" required type="text" className="input-field" placeholder="Contoh: Pekanbaru" />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <button 
                type="submit" 
                disabled={loading}
                className="btn-primary w-full md:w-auto flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Memproses Model...
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Prediksi Sekarang
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Loading Skeleton */}
        {loading && !result && !error && (
          <div className="glass-card p-6 animate-pulse">
            <div className="h-6 bg-slate-200 rounded w-1/4 mb-6"></div>
            <div className="space-y-4">
              <div className="h-4 bg-slate-200 rounded w-3/4"></div>
              <div className="h-4 bg-slate-200 rounded w-1/2"></div>
              <div className="h-4 bg-slate-200 rounded w-5/6"></div>
            </div>
          </div>
        )}

        {/* Result */}
        {result && !loading && !error && (
          <ResultCard result={result} />
        )}
      </div>
    </div>
  );
};

export default Prediction;
