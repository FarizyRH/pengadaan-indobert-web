import React from 'react';
import { BookOpen, ShieldCheck, Database, Target, BrainCircuit } from 'lucide-react';

const About = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 pb-12 animate-in fade-in duration-500">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-navy-900">Tentang Sistem</h2>
        <p className="text-slate-500 mt-2">Informasi detail mengenai proyek klasifikasi ketidakwajaran pengadaan pemerintah berbasis IndoBERT.</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <div className="glass-card p-8">
          <div className="flex items-center gap-3 mb-4 text-navy-800">
            <Target size={24} />
            <h3 className="text-xl font-bold">Tujuan Sistem</h3>
          </div>
          <p className="text-slate-600 leading-relaxed">
            Sistem ini merupakan implementasi model Natural Language Processing (NLP) untuk mengklasifikasikan tingkat ketidakwajaran pada paket pengadaan pemerintah. 
            Tujuannya adalah untuk mendemonstrasikan bagaimana teknologi AI dapat digunakan sebagai indikator awal (early warning system) 
            dalam menganalisis data teks deskriptif seperti nama paket, spesifikasi, dan uraian pekerjaan pengadaan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-card p-8">
            <div className="flex items-center gap-3 mb-4 text-navy-800">
              <BrainCircuit size={24} />
              <h3 className="text-xl font-bold">Teknologi Model</h3>
            </div>
            <p className="text-slate-600 leading-relaxed mb-4">
              Sistem ini dibangun menggunakan <strong>IndoBERT</strong>, sebuah model bahasa (language model) yang telah dilatih khusus untuk bahasa Indonesia. 
              Model telah di-finetuning pada dataset jutaan data pengadaan.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Model memproses gabungan input teks seperti jenis pengadaan, metode, nama paket, uraian, spesifikasi, dan lokasi untuk memprediksi probabilitas ketidakwajaran.
            </p>
          </div>

          <div className="glass-card p-8">
            <div className="flex items-center gap-3 mb-4 text-navy-800">
              <Database size={24} />
              <h3 className="text-xl font-bold">Dataset</h3>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Sistem ini dilatih menggunakan dataset yang bersumber dari data publik pengadaan pemerintah. 
              Dashboard yang tersedia menampilkan visualisasi dari dataset yang telah dibersihkan yang berjumlah lebih dari 2 juta record.
            </p>
          </div>
        </div>

        <div className="glass-card p-8">
          <div className="flex items-center gap-3 mb-4 text-navy-800">
            <ShieldCheck size={24} />
            <h3 className="text-xl font-bold">Kelas Prediksi</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl">
              <h4 className="font-bold text-emerald-800 mb-1">Low</h4>
              <p className="text-sm text-emerald-700">Risiko Rendah. Data pengadaan cenderung wajar berdasarkan pola model.</p>
            </div>
            <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl">
              <h4 className="font-bold text-amber-800 mb-1">Med</h4>
              <p className="text-sm text-amber-700">Risiko Sedang. Memiliki indikasi ketidakwajaran dan perlu pemeriksaan lanjutan.</p>
            </div>
            <div className="bg-rose-50 border border-rose-200 p-4 rounded-xl">
              <h4 className="font-bold text-rose-800 mb-1">High</h4>
              <p className="text-sm text-rose-700">Risiko Tinggi. Indikasi ketidakwajaran tinggi, diprioritaskan untuk evaluasi.</p>
            </div>
            <div className="bg-purple-50 border border-purple-200 p-4 rounded-xl">
              <h4 className="font-bold text-purple-800 mb-1">Absurd</h4>
              <p className="text-sm text-purple-700">Sangat Tidak Wajar. Sangat menyimpang dari pola kewajaran dan butuh peninjauan segera.</p>
            </div>
          </div>
        </div>

        <div className="bg-navy-900 text-white p-6 rounded-2xl flex gap-4 items-start shadow-xl">
          <BookOpen className="shrink-0 text-navy-300 mt-1" size={24} />
          <div>
            <h4 className="font-bold text-lg mb-2">Penafian (Disclaimer)</h4>
            <p className="text-navy-100 text-sm leading-relaxed">
              Website ini berfungsi sebagai sistem demonstrasi dan alat bantu prediksi awal. 
              Hasil yang dikeluarkan (termasuk label dan persentase keyakinan) <strong>bukan merupakan keputusan audit final</strong> dan tidak secara langsung 
              menentukan adanya unsur hukum atau korupsi. Semua hasil murni didasarkan pada perhitungan matematis probabilitas dari model NLP.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
