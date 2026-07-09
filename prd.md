# Product Requirements Document

## Website Klasifikasi Tingkat Ketidakwajaran Pengadaan Pemerintah Berbasis IndoBERT

## 1. Ringkasan Produk

Website ini merupakan sistem implementasi model Natural Language Processing berbasis IndoBERT untuk mengklasifikasikan tingkat ketidakwajaran paket pengadaan pemerintah. Sistem menerima input berupa informasi pengadaan seperti nama paket, jenis pengadaan, metode pengadaan, pagu, lembaga, uraian pekerjaan, dan spesifikasi pekerjaan. Berdasarkan input tersebut, sistem menghasilkan prediksi kategori ketidakwajaran dalam empat kelas, yaitu `low`, `med`, `high`, dan `absurd`.

Website ini berfungsi sebagai sistem demonstrasi dan alat bantu prediksi awal. Sistem tidak digunakan untuk menentukan keputusan audit final, melainkan memberikan indikator awal berdasarkan pola yang telah dipelajari model.

## 2. Latar Belakang

Pengadaan barang dan jasa pemerintah memiliki jumlah data yang besar dan sulit diawasi secara manual secara menyeluruh. Informasi seperti nama paket, uraian pekerjaan, spesifikasi pekerjaan, metode pengadaan, jenis pengadaan, pagu, lembaga, dan lokasi dapat menjadi sinyal awal untuk melihat tingkat kewajaran suatu paket pengadaan.

Model IndoBERT telah dilatih untuk mengklasifikasikan data pengadaan ke dalam empat kategori ketidakwajaran. Agar model dapat digunakan secara praktis, diperlukan website yang menyediakan antarmuka input data pengadaan dan menampilkan hasil prediksi secara mudah dipahami.

## 3. Tujuan Produk

Tujuan utama website ini adalah:

1. Menyediakan antarmuka untuk melakukan prediksi tingkat ketidakwajaran pengadaan.
2. Mengimplementasikan model IndoBERT yang telah dilatih ke dalam sistem berbasis web.
3. Menampilkan hasil prediksi dalam bentuk label, confidence score, dan probabilitas per kelas.
4. Menampilkan dashboard ringkasan dataset bersih yang digunakan dalam proyek.
5. Memberikan interpretasi singkat terhadap hasil prediksi agar mudah dipahami pengguna.

## 4. Ruang Lingkup Produk

### 4.1 Fitur yang Dibuat

Website memiliki tiga halaman utama:

1. Dashboard
2. Prediksi Pengadaan
3. Tentang Sistem

### 4.2 Fitur yang Tidak Dibuat

Fitur berikut tidak termasuk dalam ruang lingkup sistem:

1. Login pengguna.
2. Manajemen akun.
3. Riwayat prediksi.
4. Database penyimpanan hasil prediksi.
5. Training model melalui website.
6. Upload dataset untuk training ulang.
7. Keputusan audit otomatis.
8. Penentuan unsur hukum atau korupsi.

## 5. Pengguna Sistem

Pengguna utama sistem adalah:

1. Mahasiswa atau pengembang proyek yang ingin mendemonstrasikan model NLP.
2. Dosen atau evaluator yang ingin melihat implementasi model dalam bentuk website.
3. Pengguna umum yang ingin mencoba simulasi prediksi tingkat ketidakwajaran pengadaan.

## 6. Arsitektur Sistem

Sistem menggunakan arsitektur frontend dan backend terpisah.

### 6.1 Frontend

Frontend digunakan untuk menampilkan halaman website, form input, dashboard, dan hasil prediksi.

Teknologi:

* React
* Vite
* Tailwind CSS
* Recharts

### 6.2 Backend

Backend digunakan untuk menerima request dari frontend, memproses input, menjalankan model IndoBERT, dan mengembalikan hasil prediksi.

Teknologi:

* FastAPI
* Python
* PyTorch
* Hugging Face Transformers
* Pandas

### 6.3 Model

Model yang digunakan adalah IndoBERT yang telah melalui proses fine-tuning untuk klasifikasi empat kelas.

Kelas target:

```text
low
med
high
absurd
```

## 7. Alur Sistem

### 7.1 Alur Prediksi

1. Pengguna membuka halaman Prediksi.
2. Pengguna mengisi form data pengadaan.
3. Pengguna menekan tombol Prediksi.
4. Frontend mengirim data ke backend melalui endpoint `/predict`.
5. Backend melakukan preprocessing input.
6. Backend menggabungkan input menjadi format teks yang sesuai dengan format training.
7. Backend melakukan tokenisasi menggunakan tokenizer IndoBERT.
8. Model IndoBERT menghasilkan logits.
9. Backend mengubah logits menjadi probabilitas menggunakan softmax.
10. Backend menentukan label dengan probabilitas tertinggi.
11. Backend mengirim hasil prediksi ke frontend.
12. Frontend menampilkan label, confidence score, probabilitas per kelas, dan interpretasi.

### 7.2 Alur Dashboard

1. Pengguna membuka halaman Dashboard.
2. Frontend memanggil endpoint `/dashboard`.
3. Backend membaca dataset CSV.
4. Backend melakukan cleaning sederhana pada label dan data yang dibutuhkan.
5. Backend menghitung statistik dataset.
6. Frontend menampilkan ringkasan statistik dalam bentuk card, chart, dan tabel contoh data.

## 8. Input Sistem

Input sistem pada halaman prediksi terdiri dari:

| Nama Field           | Tipe Input      | Keterangan                                          |
| -------------------- | --------------- | --------------------------------------------------- |
| jenisPengadaan       | Text / Dropdown | Jenis pengadaan, misalnya Barang atau Jasa Lainnya  |
| metode               | Text / Dropdown | Metode pengadaan, misalnya Tender atau E-Purchasing |
| paket                | Textarea        | Nama paket pengadaan                                |
| uraianPekerjaan      | Textarea        | Uraian pekerjaan                                    |
| spesifikasiPekerjaan | Textarea        | Spesifikasi pekerjaan                               |
| pagu                 | Number          | Nilai pagu anggaran                                 |
| sumberDana           | Text / Dropdown | Sumber dana seperti APBD atau APBN                  |
| isUMKM               | Dropdown        | Ya atau Tidak                                       |
| dalamNegeri          | Dropdown        | Ya atau Tidak                                       |
| volumePekerjaan      | Text            | Volume pekerjaan                                    |
| ownerType            | Text            | Jenis pemilik/pengelola pengadaan                   |
| lembaga              | Text            | Nama lembaga                                        |
| satker               | Text            | Nama satuan kerja                                   |
| lokasi               | Text            | Lokasi pengadaan                                    |
| pemilihanDate        | Date            | Tanggal pemilihan pengadaan                         |

## 9. Format Input Model

Backend harus menggabungkan input menjadi satu teks dengan urutan berikut:

```text
jenisPengadaan | metode | paket | uraianPekerjaan | spesifikasiPekerjaan | pagu_kategori | sumberDana | isUMKM | dalamNegeri | volumePekerjaan | ownerType | lembaga | satker | lokasi | tahun_pemilihan | bulan_pemilihan
```

Jika ada field kosong, sistem menggantinya dengan:

```text
Tidak diketahui
```

Contoh input model:

```text
Barang | E-Purchasing | Belanja Kawat/Faksimili/Internet/TV Berlangganan | Pengadaan layanan internet kantor selama 12 bulan | Internet dedicated 100 Mbps termasuk instalasi dan maintenance | besar | APBD | Tidak | Ya | 1 paket | Pemerintah Daerah | DPRD | Sekretariat DPRD | Pekanbaru | 2026 | 5
```

## 10. Kategori Pagu

Nilai `pagu` diubah menjadi kategori agar lebih sesuai dengan format fitur model.

Aturan kategori:

|                        Rentang Pagu | Kategori     |
| ----------------------------------: | ------------ |
|                       ≤ 100.000.000 | sangat_kecil |
|     > 100.000.000 dan ≤ 500.000.000 | kecil        |
|   > 500.000.000 dan ≤ 1.000.000.000 | sedang       |
| > 1.000.000.000 dan ≤ 5.000.000.000 | besar        |
|                     > 5.000.000.000 | sangat_besar |

## 11. Output Sistem

Output utama sistem adalah hasil prediksi model.

Output yang ditampilkan:

| Output           | Keterangan                                                 |
| ---------------- | ---------------------------------------------------------- |
| predicted_label  | Label prediksi: low, med, high, atau absurd                |
| risk_level       | Tingkat risiko dalam bahasa Indonesia                      |
| confidence       | Nilai probabilitas tertinggi                               |
| probabilities    | Probabilitas untuk setiap kelas                            |
| interpretation   | Penjelasan singkat hasil prediksi                          |
| model_input_text | Teks input yang dikirim ke model, opsional untuk debugging |

Mapping label:

| Label  | Tampilan Risiko    |
| ------ | ------------------ |
| low    | Risiko rendah      |
| med    | Risiko sedang      |
| high   | Risiko tinggi      |
| absurd | Sangat tidak wajar |

## 12. Interpretasi Hasil

Interpretasi hasil prediksi:

| Label  | Interpretasi                                                                                        |
| ------ | --------------------------------------------------------------------------------------------------- |
| low    | Data pengadaan cenderung wajar berdasarkan pola yang dipelajari model.                              |
| med    | Data pengadaan memiliki indikasi ketidakwajaran sedang dan perlu pemeriksaan lebih lanjut.          |
| high   | Data pengadaan memiliki indikasi ketidakwajaran tinggi dan sebaiknya diprioritaskan untuk evaluasi. |
| absurd | Data pengadaan sangat tidak wajar berdasarkan pola model dan memerlukan peninjauan lebih lanjut.    |

Catatan wajib yang ditampilkan:

```text
Hasil prediksi merupakan indikator awal berbasis model NLP dan bukan keputusan audit final.
```

## 13. Halaman Website

## 13.1 Dashboard

Dashboard menampilkan ringkasan dataset bersih yang digunakan dalam proyek.

Komponen dashboard:

1. Card total data bersih.
2. Card jumlah data label low.
3. Card jumlah data label med.
4. Card jumlah data label high.
5. Card jumlah data label absurd.
6. Grafik distribusi label.
7. Grafik distribusi jenis pengadaan.
8. Grafik distribusi metode pengadaan.
9. Ringkasan pagu, seperti rata-rata, median, dan nilai maksimum.
10. Tabel contoh beberapa data pengadaan.

Data dashboard berasal dari dataset yang sudah dibersihkan, bukan dari data mentah langsung.

## 13.2 Halaman Prediksi

Halaman prediksi adalah fitur utama sistem.

Komponen halaman:

1. Form input data pengadaan.
2. Tombol Prediksi.
3. Loading state saat request berjalan.
4. Result card hasil prediksi.
5. Confidence score.
6. Probability bar untuk low, med, high, dan absurd.
7. Interpretasi hasil.
8. Catatan bahwa hasil prediksi bukan audit final.

## 13.3 Halaman Tentang Sistem

Halaman ini berisi informasi singkat mengenai sistem.

Isi halaman:

1. Penjelasan tujuan sistem.
2. Penjelasan bahwa sistem menggunakan IndoBERT.
3. Penjelasan kelas prediksi low, med, high, dan absurd.
4. Penjelasan bahwa dataset berasal dari data pengadaan pemerintah.
5. Penjelasan bahwa hasil hanya indikator awal.

## 14. Endpoint Backend

## 14.1 GET `/`

Endpoint untuk mengecek apakah API aktif.

Response:

```json
{
  "message": "API IndoBERT Pengadaan aktif"
}
```

## 14.2 POST `/predict`

Endpoint untuk melakukan prediksi.

Request body:

```json
{
  "jenisPengadaan": "Barang",
  "metode": "E-Purchasing",
  "paket": "Belanja Kawat/Faksimili/Internet/TV Berlangganan",
  "uraianPekerjaan": "Pengadaan layanan internet kantor selama 12 bulan",
  "spesifikasiPekerjaan": "Internet dedicated 100 Mbps termasuk instalasi dan maintenance",
  "pagu": 500000000,
  "sumberDana": "APBD",
  "isUMKM": "Tidak",
  "dalamNegeri": "Ya",
  "volumePekerjaan": "1 paket",
  "ownerType": "Pemerintah Daerah",
  "lembaga": "DPRD",
  "satker": "Sekretariat DPRD",
  "lokasi": "Pekanbaru",
  "pemilihanDate": "2026-05-01"
}
```

Response:

```json
{
  "predicted_label": "med",
  "risk_level": "Risiko sedang",
  "confidence": 0.7425,
  "probabilities": {
    "low": 0.1830,
    "med": 0.7425,
    "high": 0.0592,
    "absurd": 0.0153
  },
  "interpretation": "Data pengadaan ini diprediksi memiliki tingkat ketidakwajaran sedang dan perlu pemeriksaan lebih lanjut.",
  "model_input_text": "Barang | E-Purchasing | Belanja Kawat/Faksimili/Internet/TV Berlangganan | ..."
}
```

## 14.3 GET `/dashboard`

Endpoint untuk mengambil statistik dashboard.

Response:

```json
{
  "total_data": 2219680,
  "label_distribution": {
    "low": 2091915,
    "med": 105197,
    "high": 19701,
    "absurd": 2867
  },
  "jenis_pengadaan_distribution": {},
  "metode_distribution": {},
  "pagu_summary": {
    "mean": 0,
    "median": 0,
    "max": 0
  },
  "sample_data": []
}
```

## 15. Kolom Dataset

Dataset memiliki kolom berikut:

```text
paket
dalamNegeri
jenisPengadaan
metode
lembaga
satker
lokasi
id
pagu
pemilihanDate
sumberDana
isUMKM
volumePekerjaan
uraianPekerjaan
spesifikasiPekerjaan
ownerType
potensiPemborosan
tags.isInappropriate
tags.inappropriateReason
jumlahTagAktif
```

## 16. Kolom yang Digunakan Model

Kolom yang digunakan sebagai input model:

```text
jenisPengadaan
metode
paket
uraianPekerjaan
spesifikasiPekerjaan
pagu_kategori
sumberDana
isUMKM
dalamNegeri
volumePekerjaan
ownerType
lembaga
satker
lokasi
tahun_pemilihan
bulan_pemilihan
```

## 17. Kolom yang Tidak Digunakan Model

Kolom berikut tidak digunakan sebagai input model:

```text
tags.isInappropriate
tags.inappropriateReason
jumlahTagAktif
potensiPemborosan
id
```

Alasan:

1. `tags.isInappropriate` adalah target label.
2. `tags.inappropriateReason` mengandung alasan label sehingga berisiko data leakage.
3. `jumlahTagAktif` terlalu dekat dengan informasi label.
4. `potensiPemborosan` berisiko terlalu dekat dengan hasil analisis.
5. `id` tidak memiliki makna semantik untuk prediksi.

## 18. Desain UI

Karakter desain:

1. Modern.
2. Bersih.
3. Profesional.
4. Mudah dipahami.
5. Cocok untuk presentasi proyek kampus.

Rekomendasi warna:

1. Biru navy sebagai warna utama.
2. Putih sebagai background utama.
3. Abu muda untuk background section.
4. Warna label:

   * low: hijau
   * med: kuning/oranye
   * high: merah
   * absurd: ungu/merah gelap

Komponen UI:

1. Navbar.
2. Card statistik.
3. Chart distribusi.
4. Form input.
5. Result card.
6. Probability bar.
7. Alert/catatan interpretasi.

## 19. Kebutuhan Non-Fungsional

### 19.1 Usability

Website harus mudah digunakan dan form input harus jelas.

### 19.2 Performance

Prediksi satu data sebaiknya selesai dalam beberapa detik setelah model berhasil dimuat.

### 19.3 Reliability

Backend harus memberikan pesan error yang jelas jika model belum ditemukan atau input tidak valid.

### 19.4 Maintainability

Kode frontend dan backend harus dipisahkan agar mudah dikembangkan.

### 19.5 Compatibility

Sistem harus dapat dijalankan di Windows.

## 20. Struktur Folder

Struktur folder yang disarankan:

```text
pengadaan-indobert-web/
├── backend/
│   ├── main.py
│   ├── requirements.txt
│   ├── model/
│   │   └── indobert_pengadaan/
│   └── data/
│       └── dataset_gabungan.csv
│
└── frontend/
    ├── package.json
    ├── index.html
    ├── src/
    │   ├── main.jsx
    │   ├── App.jsx
    │   ├── api.js
    │   ├── pages/
    │   │   ├── Dashboard.jsx
    │   │   ├── Prediction.jsx
    │   │   └── About.jsx
    │   └── components/
    │       ├── Navbar.jsx
    │       ├── StatCard.jsx
    │       ├── ResultCard.jsx
    │       └── ProbabilityBar.jsx
```

## 21. Acceptance Criteria

Sistem dianggap selesai apabila memenuhi kriteria berikut:

1. Frontend dapat dijalankan menggunakan React + Vite.
2. Backend dapat dijalankan menggunakan FastAPI.
3. Endpoint `/` berhasil menampilkan status API aktif.
4. Endpoint `/predict` menerima input pengadaan dan mengembalikan hasil prediksi.
5. Model IndoBERT berhasil dimuat dari folder model.
6. Halaman Prediksi dapat mengirim data ke backend.
7. Halaman Prediksi menampilkan label, confidence, probabilitas per kelas, dan interpretasi.
8. Halaman Dashboard menampilkan ringkasan dataset bersih.
9. Halaman Tentang Sistem menampilkan penjelasan sistem.
10. Website dapat dijalankan di Windows.
11. Sistem tidak menggunakan kolom leakage sebagai input model.
12. Hasil prediksi menampilkan catatan bahwa output hanya indikator awal.

## 22. Risiko dan Mitigasi

| Risiko                                             | Dampak                                 | Mitigasi                                               |
| -------------------------------------------------- | -------------------------------------- | ------------------------------------------------------ |
| Model tidak ditemukan                              | Backend gagal prediksi                 | Pastikan path model jelas dan beri pesan error         |
| Format input tidak sama dengan training            | Hasil prediksi tidak konsisten         | Gunakan fungsi preprocessing yang sama                 |
| Dataset dashboard terlalu besar                    | Dashboard lambat                       | Gunakan statistik ringkas atau cache hasil             |
| Confidence terlalu tinggi dianggap keputusan final | Salah interpretasi                     | Tampilkan catatan bahwa hasil bukan audit final        |
| Model lemah pada kelas minoritas                   | Prediksi med/high/absurd kurang stabil | Tampilkan probabilitas per kelas dan bukan hanya label |

## 23. Prioritas Pengembangan

### Prioritas 1

1. Backend FastAPI.
2. Load model.
3. Endpoint `/predict`.
4. Halaman Prediksi.
5. Tampilan hasil prediksi.

### Prioritas 2

1. Dashboard dataset.
2. Grafik distribusi label.
3. Grafik jenis pengadaan dan metode.

### Prioritas 3

1. Halaman Tentang Sistem.
2. Penyempurnaan UI.
3. Error handling.
4. Responsive layout.

## 24. Kesimpulan

Website ini dirancang sebagai implementasi model IndoBERT untuk klasifikasi tingkat ketidakwajaran pengadaan pemerintah. Sistem berfokus pada proses prediksi satu data pengadaan dan visualisasi ringkasan dataset bersih. Output sistem berupa label `low`, `med`, `high`, atau `absurd`, confidence score, probabilitas per kelas, dan interpretasi singkat. Sistem tidak menggantikan proses audit manual, melainkan menjadi alat bantu prediksi awal berbasis NLP.
