# Panduan Standard Membina Aplikasi Web Nota Pembelajaran Interaktif daripada Fail PDF

Dokumen ini ialah templat arahan (*prompt blueprint*) untuk menukar **sebarang fail nota PDF** (mana-mana subjek, kursus, atau bidang) menjadi sebuah **aplikasi web nota pembelajaran interaktif** yang moden, responsif, lengkap dengan gambar sebenar daripada PDF, peta minda boleh klik, video YouTube, kuiz, dan sedia untuk dilancarkan (*deploy*) ke GitHub & Netlify.

---

## 1. Peranan & Prinsip Kandungan

- **Peranan**: Bertindak sebagai Jurutera Web Kanan & Pereka Pengalaman Pembelajaran (*Learning Experience Designer*).
- **Kesetiaan 100% kepada PDF**: Semua definisi, nombor, formula, jadual, kajian kes, dan contoh mestilah datang **100% daripada fail PDF yang dimuat naik**. Jangan reka fakta, formula, atau angka luar.
- **Bahasa**: Kekalkan bahasa utama nota PDF (contoh: Bahasa Melayu dengan istilah teknikal Inggeris dalam kurungan seperti dalam slaid asal).
- **Tanpa Ciri Tidak Diminta**: Jangan tambah chatbot AI, panel "Ask AI", atau fungsi muat naik/analisis PDF baharu melainkan diminta secara khusus.

---

## 2. Reka Bentuk Visual, Warna & Tipografi

- **Palet Warna Menarik & Berkontras Tinggi**:
  - Warna utama: **Indigo** (`#4F46E5`), aksen sekunder **Teal** (`#0D9488`), sorotan/amaran **Amber** (`#D97706`), status betul **Emerald**, status ralat **Rose**.
  - Latar lembut Mod Cerah (`#F3F6FC`) dan Mod Gelap (`#080D1A`) yang sekata pada semua kad, jadual, dan borang.
- **Mod Cerah / Gelap (*Light / Dark Mode*)**:
  - Jika menggunakan Tailwind CSS v4, wajib sertakan `@custom-variant dark (&:where(.dark, .dark *));` di dalam `src/index.css`.
- **Tipografi Besar & Selesa Dibaca**:
  - Fon moden: `Outfit` (tajuk), `Plus Jakarta Sans` (teks badan), `IBM Plex Mono` (formula, angka, kod).
  - Sediakan butang kawalan saiz teks **`A` / `A+` / `A++`** di bar sisi (*default* `A+` / lebih besar untuk keselesaan membaca nota).
- **Antara Muka Bersih**:
  - Reka letak responsif (*desktop sidebar* + *mobile drawer* + bar kemajuan melekat di bahagian atas).
  - Simpan kemajuan modul dibaca, skor kuiz terbaik, tema, dan saiz teks dalam `localStorage`.
  - Sediakan pengesahan *inline* (jangan guna `window.alert` atau `window.confirm`) untuk butang *Set Semula Kemajuan*.

---

## 3. Pengekstrakan Gambar Sebenar daripada PDF

- Ekstrak semua gambar sebenar, foto komponen, rajah litar, jadual bergambar, dan contoh fizikal (cth: plat nama, peralatan) daripada fail PDF sebagai fail `.jpg` yang dioptimumkan di dalam folder `public/assets/pdf-images/`.
- Pastikan setiap potongan (*crop*) disemak supaya label dan teks pada gambar tidak terpotong.
- Paparkan setiap gambar menggunakan komponen bingkai khas (`PdfFigure`) yang mempunyai:
  - Latar putih bersih (`bg-white`) supaya teks rajah kekal jelas dalam Mod Gelap.
  - Kapsyen penerangan serta rujukan nombor halaman PDF (cth: `Hal. 7`).
  - Fungsi **klik untuk besarkan (*lightbox zoom modal*)** bagi memeriksa butiran halus.
- **Penting untuk GitHub**: Selepas gambar diekstrak, **padam fail PDF mentah yang besar** (cth: > 25 MB) daripada folder `public/` dan masukkan folder lampiran asal ke dalam `.gitignore` supaya *push* ke GitHub tidak gagal akibat had saiz fail.

---

## 4. Integrasi Video YouTube (Jika Berkaitan)

- Jika pautan YouTube disertakan, kenal pasti topik setiap video dan letakkannya **tepat pada bahagian nota atau konsep yang sepadan**.
- Gunakan komponen kad video (`YouTubeVideoCard`) yang menampilkan:
  - Lakaran kecil (*thumbnail*) + butang main klik-untuk-muat (*click-to-play iframe embed* 16:9).
  - Pautan terus **Buka di YouTube** (`target="_blank" rel="noopener noreferrer"`).

---

## 5. Struktur 8 Modul Pembelajaran Interaktif

Sesuaikan tajuk modul mengikut isi kandungan PDF yang dimuat naik:

| No. | Modul | Komponen Interaktif Wajib |
| :-: | :--- | :--- |
| **01** | **Pengenalan & Binaan Asas** | Banner tajuk + metrik utama, senarai Hasil Pembelajaran, rajah interaktif dengan titik panas (*hotspots*) boleh klik, **Galeri Gambar & Rajah Sebenar PDF**, dan Glosari Mini. |
| **02** | **Prinsip & Simulator** | Perbandingan konsep utama (+ video YouTube jika ada) dan **Simulator Masa Nyata** dengan kawalan slaid/suis (*power*, kelajuan, arah, parameter) yang menggerakkan visualisasi SVG secara langsung. |
| **03** | **Kalkulator & Perbandingan Jenis** | **Kalkulator Formula** berasaskan rumus tepat dalam PDF + preset contoh, diikuti **Jadual Perbandingan Boleh Tapis** dan panel pemeriksa yang memaparkan **Foto Sebenar PDF** serta pilihan tukar antara **Rajah Asal PDF** dan **Skematik Ringkas SVG**. |
| **04** | **Simulasi Proses Berlangkah** | Pemain langkah demi langkah (*Mula Auto*, *Jeda*, *Sebelum*, *Seterusnya*, *Set Semula*) bagi proses kerja utama dalam nota, lengkap dengan rajah rujukan asal PDF. |
| **05** | **Spesifikasi & Kajian Kes** | Kad parameter utama + latihan **Kajian Kes Berperingkat** memaparkan gambar sebenar PDF (cth: plat nama / jadual), butang **Petunjuk (Hint)**, dan butang dedah langkah penyelesaian satu demi satu. |
| **06** | **Aplikasi & Analisis Pro/Kontra** | Katalog aplikasi dunia sebenar yang boleh dicari (*search*) dan ditapis mengikut kategori, diikuti matriks perbandingan **Kelebihan vs Kekurangan**. |
| **07** | **Peta Minda Interaktif** | Visualisasi pokok (*SVG Tidy Tree*) merangkumi keseluruhan tajuk dan sub-topik PDF. Boleh diklik untuk melihat isi penting + nombor halaman, kembang/ringkas cabang, kawalan zum, dan butang lompat terus ke modul berkaitan. |
| **08** | **Kuiz Formatif & Padanan** | 2 tab penilaian: **(1) Kuiz Aneka Pilihan (15 Soalan MCQ)** dengan semakan serta-merta, penerangan berpandukan halaman PDF, dan ringkasan tahap penguasaan; **(2) Kuiz Padanan (3 Set)** antara istilah/jenis dengan fungsi/aplikasi lengkap dengan butang rawak semula. |

---

## 6. Tetapan Sedia Lancar (*Deploy*) ke GitHub & Netlify

Bagi mengelakkan ralat **skrin putih (*white screen*)** selepas *deploy* ke Netlify, wajib sertakan dua fail berikut:

### Fail `netlify.toml` (di folder akar projek)
```toml
[build]
  command = "npm run build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "22"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Fail `public/_redirects`
```text
/* /index.html 200
```

### Checklist Sebelum *Deploy*:
1. Pastikan tiada fail PDF mentah bersaiz besar (> 25 MB) dalam repositori sebelum *push* ke GitHub.
2. Jalankan ujian binaan (`npm run build`) dan semakan TypeScript (`npm run lint`) tanpa ralat.
3. Di Netlify, gunakan **Import an existing project → GitHub** (jangan *drag & drop* folder kod sumber mentah tanpa `dist`).

---

## 7. Contoh Arahan Ringkas untuk Penggunaan Semula

Salin dan tampal arahan ini apabila anda memuat naik fail PDF baharu:

> *"Gunakan panduan dalam `PANDUAN_NOTA_INTERAKTIF.md` ini untuk menukar fail PDF yang saya muat naik menjadi aplikasi web nota pembelajaran interaktif yang lengkap. Ekstrak semua gambar dan rajah penting daripada PDF ke `public/assets/pdf-images/`, bina kesemua 8 modul termasuk Peta Minda Interaktif dan Kuiz MCQ + Padanan, gunakan palet warna Indigo/Teal/Amber dengan saiz fon besar (`A / A+ / A++`), masukkan `netlify.toml`, dan padam fail PDF mentah selepas selesai ekstrak gambar supaya mudah di-push ke GitHub dan dilancarkan di Netlify."*
