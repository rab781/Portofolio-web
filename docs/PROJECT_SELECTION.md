# Seleksi Proyek untuk Portofolio

> Disusun 18 Nov 2026 dari audit 36 repo publik `github.com/rab781`.
> Tujuan portofolio: **magang / mencari kerja di bidang AI & Data Science.**
> Dasar penilaian: README, struktur folder, dan output notebook yang benar-benar terbaca. Jika angka tidak tertulis di repo, saya tulis "tidak ditemukan", bukan menebak.
> Saya tidak membaca seluruh kode dan tidak memindai riwayat commit.

## Cara menilai
Recruiter AI/DS magang biasanya mencari, berurutan: (1) bukti **model/analisis nyata dengan metrik**, (2) **bisa dicoba atau dilihat** (demo, screenshot), (3) **repo rapi** (README, cara menjalankan), (4) **inisiatif mandiri**. Karena itu proyek ML bermetrik dan berdemo diprioritaskan di atas proyek web biasa.

---

## Peringkat

### Tier A: tampilkan sebagai "Selected Work" (maksimal 5)

| # | Proyek | Skor | Bidang | Alasan masuk | Yang harus diperbaiki dulu |
|---|---|---|---|---|---|
| 1 | **Deteksi-Daun-kopi** | 3,5 | Computer Vision | Bukti ML terkuat: 7 arsitektur CNN dibandingkan pada 6.277 gambar, split 80/10/10. Terbaik EfficientNetB0 akurasi 0,90 (macro-F1 0,90, ROC-AUC makro 0,9863) pada 628 gambar uji. Kolaborasi dengan dosen. | Ganti nama notebook `Untitled35 (2).ipynb`. Sinkronkan angka README ("~90% val (est.)") dengan angka test di notebook. Hapus klaim `models/` dan `data/` yang tidak ada. Tambahkan **demo** (lihat bagian "Satu hal yang paling berdampak"). |
| 2 | **Project-Comvis** | 3 | Object Detection | YOLOv8n 9 kelas, mAP50 0,900 dan mAP50-95 0,871 pada 196 gambar validasi, artefak latih lengkap. | **Tidak ada README.** Jelaskan 9 kelas, sumber dataset (Roboflow), konteksnya. Catat bahwa metrik berasal dari set validasi (tidak ada set test). Hapus `yolov8n.pt`. |
| 3 | **SIMT-Kompetisi-Explorer** | 4 | Data Engineering + Analitik | README paling kuat di batch ini: scraper, SQLite, FastAPI, dashboard Streamlit 5 halaman, data nyata. Membuktikan Anda bisa membangun pipeline data end-to-end. | Tambah screenshot dashboard dan 3–5 temuan analisis. Tambah `.gitignore` (`__pycache__`, `kompetisi.db`). Samakan nama repo di README. Catatan etika scraping. |
| 4 | **Auto-Clip** | 3 | AI Pipeline (Speech + LLM) | Pipeline unik: Whisper `large-v3-turbo`, DeepSeek-V3 memilih momen, subtitle animasi per kata. Dokumentasi dan tes (±14, termasuk SSRF) ada. Sangat **cocok didemokan lewat video**. | README masih placeholder (`yourusername`, "Your Name"). Tambahkan `LICENSE` dan `.env.example`. Tambah video/GIF demo. Tambah evaluasi sederhana kualitas klip. |
| 5 | **RabTradebot** | 4 (rekayasa) | Software + ML (GRU TensorFlow.js) | Repo paling matang secara rekayasa: ±50 file tes, Docker, PM2, Prisma, backtest, paper trading, MIT. Anda sudah memilihnya. | Tidak ada **hasil backtest** tertulis, jadi tambahkan angka (win rate, drawdown, periode data). Bersihkan folder `.b42-patch2-backup-*`, `B4.2_PATCH2_READY`, `.jules`. Perkecil `ROADMAP_TODO.md` (80 KB). Perbaiki tautan `CONTRIBUTING.md`. |

> **Catatan konten situs saat ini:** situs menulis RabTradeBot sebagai "Python"; repo sebenarnya **TypeScript**. Perlu disamakan.

### Tier B: tampilkan sebagai "Other Projects" (kartu kecil, tanpa halaman studi kasus)

| Proyek | Skor | Catatan |
|---|---|---|
| **restorasi-citra** | 3,5 | Aplikasi Flask denoising (HalfUNet + NAFBlock, SIDD). Ada UI. Namun metrik lemah (Val PSNR 24,21 dB, SSIM 0,5951 pada epoch 3, evaluasi test terhenti). Tampilkan hanya jika Anda menambah **gambar sebelum/sesudah** dan menyelesaikan evaluasi test. |
| **Presentation-Tools** | 3 | Kontrol slide lewat gestur dan suara (OpenCV, Vosk). Demo menarik, tetapi README mengklaim 7 gestur sementara kode hanya memverifikasi **swipe kiri/kanan**. Sesuaikan README dengan kenyataan sebelum ditampilkan. |
| **trip-planner** | 3 | Itinerary + budget + chatbot LLM (Laravel 12, Chutes AI). Menunjukkan integrasi LLM dan full-stack. Bagian "AI"-nya dominan integrasi API dan *nearest-neighbor*. |
| **BakoBot** | 3 | Bot Telegram scraping harga komoditas Jatim (APScheduler, SQLAlchemy, 4 file pytest). Matang, tetapi tanpa AI/ML dan README hanya 596 byte. |
| **WIB Fish Farm** | 2 | E-commerce untuk **toko nyata di Jember** (Laravel, RajaOngkir, deploy Railway). Bukan AI, tetapi menunjukkan pengalaman proyek klien nyata. Cukup satu baris di "Other Projects". Ganti `your-demo-url.com`. |

### Tier C: jangan dipajang (atau hanya disebut sebagai skill)

| Repo | Alasan |
|---|---|
| **Fraud-and-Online-gamble-Detection** | Hanya EDA 1.000 baris dataset PaySim; tidak ada model dan tidak ada data judi online. Judul menjanjikan lebih dari isinya. Jangan dipajang. |
| **Agri-ReSciFlow** | Repo rusak: isi file tidak cocok dengan namanya, `package.json` kosong, tidak bisa di-build. Idenya bagus. Perbaiki dulu, baru pertimbangkan. |
| **SkillLearn-PWEB** | Tugas kelompok kuliah, bukan AI. README memuat **NIM, email, dan kata sandi demo** (`password123`). Hapus data pribadi itu. |
| **restorasi-cirta-ai-dataset-baru** | Hanya artefak latih YOLOv8n; notebook 0 byte; mAP50 0,636, jauh lebih rendah dari Project-Comvis. Nama repo tidak sesuai isi. Gabungkan atau arsipkan. |
| `PBO-*`, `pbo-*`, `A_232410101059_utspbo`, `Tugas-PBO-*`, `UTS-PWEB-*`, `Latihan-Program`, `Test`, `Raihan`, `SkillLearn`, `Citech-Medtech.ai`, `Portofolio-Peweb`, `rab781` | Tugas kuliah, repo kosong, atau konfigurasi. Tidak untuk dipamerkan. |
| `Portofolio-web` | Repo situs ini sendiri. Tampilkan tautannya di footer saja. |
| `Presentation-Tools`, `restorasi-citra` (jika belum dirapikan) | Lihat Tier B. |

---

## Masalah yang perlu Anda cek pada proyek yang sudah ada di situs

1. **Road Damage Detection** ("YOLOv8, 91% accuracy") dan **MyAnemone** (sistem laundry): **tidak ada di repo publik** `rab781`. Kemungkinan privat atau belum di-upload. Jika tidak bisa dibuktikan (repo, laporan, atau sertifikat), recruiter bisa meragukannya.
   - Pilihan: (a) jadikan repo publik, (b) tulis "private / confidential" dengan penjelasan, atau (c) turunkan ke Tier B.
   - Angka "91% accuracy" untuk deteksi objek sebaiknya diganti metrik baku (mAP50, precision, recall).
   - Mungkin angka 0,90 mAP50 milik **Project-Comvis**? Mohon pastikan apakah "Road Damage" dan "Comvis" proyek yang sama atau berbeda, supaya tidak terjadi klaim ganda atau keliru.
2. **Gambar proyek**: situs memakai foto yang tidak sesuai isi. Ganti dengan **screenshot hasil nyata**: confusion matrix dan ROC (Deteksi-Daun-kopi), gambar prediksi dan kurva PR (Project-Comvis), screenshot dashboard (SIMT), tangkapan layar Telegram (RabTradebot), video (Auto-Clip).

## Kebersihan GitHub (penting untuk recruiter)

- **Banyak PR terbuka:** `open_issues_count` (termasuk PR) tercatat 325 (trip-planner), 314 (Portofolio-web), 290 (RabTradebot), 260 (Auto-Clip), 236 (Presentation-Tools). Ini **dugaan saya**: sebagian besar PR otomatis dari agen (ada folder `.jules/`, commit "⚡ Bolt", "Palette" di repo portofolio). Recruiter yang membuka repo akan melihat ratusan PR terbuka. Sebaiknya tutup/merge PR yang tidak dipakai, dan nonaktifkan agen otomatis yang tidak lagi diperlukan.
- **Folder agen** (`.jules/`, `.Jules/`, `.agents/`) ada di beberapa repo. Pertimbangkan menghapusnya dari repo yang akan dipamerkan.
- **LICENSE:** README beberapa repo mengklaim MIT padahal file `LICENSE` tidak ada (Auto-Clip, trip-planner, WIB Fish Farm).
- **README minim atau tidak ada:** Project-Comvis, BakoBot, Fraud-and-Online-gamble-Detection, `restorasi-citra` (README.md satu baris).
- **Profil GitHub** sudah memuat link portofolio (bit.ly), LinkedIn, dan Instagram `rrab.1`. Pastikan bit.ly mengarah ke situs baru nanti.
- **Topik/tag repo:** semua `topics` kosong. Tambahkan (`computer-vision`, `yolov8`, `telegram-bot`, dst.).
- **Pin 6 repo** di profil sesuai Tier A + satu pilihan Tier B.

## Satu hal yang paling berdampak
Buat **satu demo yang bisa dicoba** untuk **Deteksi-Daun-kopi**: antarmuka sederhana (Streamlit atau Gradio) di **Hugging Face Spaces** (gratis): unggah foto daun, lihat prediksi dan skor kepercayaan. Ini mengubah repo notebook menjadi bukti yang bisa dicoba recruiter dalam 30 detik, dan juga melengkapi studi kasus di situs.
Prioritas berikutnya: README Project-Comvis, lalu video demo Auto-Clip.

## Usulan urutan tampil di situs

1. Deteksi-Daun-kopi (riset CV, metrik kuat)
2. Project-Comvis (deteksi objek YOLOv8)
3. SIMT-Kompetisi-Explorer (pipeline data + dashboard)
4. Auto-Clip (pipeline AI Whisper + LLM)
5. RabTradebot (rekayasa perangkat lunak + ML)
6. *Other projects:* restorasi-citra, Presentation-Tools, trip-planner, BakoBot, WIB Fish Farm

Setiap kartu proyek memakai "satuan" khas, mengikuti ide dari referensi **Creative Reference Library**: misalnya `7 model`, `mAP50 0.90`, `6.277 gambar`, `±50 tes`, `5 halaman dashboard`.

## Konfirmasi dari Anda (18 Nov 2026) dan dampaknya

| Konfirmasi | Dampak di situs |
|---|---|
| Road Damage Detection adalah **proyek mata kuliah Deep Learning**, tanpa repo. | Ditampilkan sebagai "Course Project · Deep Learning", **tanpa tombol GitHub**. Angka 91% tetap berlabel "reported accuracy". |
| Project-Comvis = klasifikasi penyakit **daun pare**, data dari **Kaggle**. | Ditampilkan sebagai *Bitter Gourd Leaf Disease Detection*. Catatan: konfigurasi latih tertulis `task: detect` (deteksi objek, bukan klasifikasi murni) dan `data: .../roboflow_download/data.yaml`. Teks situs ditulis "deteksi + data Kaggle yang dimuat dari ekspor Roboflow". Mohon koreksi bila berbeda. |
| Auto-Clip dan RabTradebot dikerjakan sendiri dengan bantuan AI (*vibe coding*). | Kedua kartu diberi label **"AI-assisted"** dan kalimat "Built independently with the help of AI coding assistants." |
| Instagram boleh tampil. | Tautan Twitter placeholder diganti Instagram `rrab.1` di footer kontak. |

## Strategi demo model: apakah memperberat situs?
Hanya jika model **dibundel ke dalam situs**. Jangan lakukan itu. Pola yang disarankan:

1. **Hosting model terpisah** di Hugging Face Spaces (Gradio/Streamlit, gratis). Situs portofolio hanya berisi **tautan** atau iframe. Ukuran bundle situs tidak berubah.
2. **Muat hanya saat diminta (click-to-load).** Di halaman proyek, tampilkan tombol *Try the demo*; iframe baru dimuat setelah diklik. Sebelum itu yang tampil adalah **GIF/video pendek** atau tangkapan layar. Hasilnya: nol biaya muat di awal.
3. **Hindari menjalankan model di browser** (TensorFlow.js/ONNX Web) untuk portofolio ini. Library inferensi dan bobot model menambah beberapa MB, lambat di HP kelas menengah, dan bertentangan dengan tujuan situs yang ringan.
4. **Perkecil model untuk demo:** konversi ke TFLite atau ONNX, atau gunakan checkpoint yang lebih kecil, supaya Space cepat merespons di CPU gratis.
5. **Perhatikan "tidur" Space gratis:** Space yang lama tidak dipakai bisa tertidur dan butuh beberapa detik untuk bangun. Pasang keterangan "demo mungkin butuh beberapa detik untuk menyala" di tombolnya, dan tetap sediakan video sebagai cadangan.

Urutan pengerjaan yang saya sarankan: (1) demo **Deteksi-Daun-kopi** (paling bernilai), (2) demo **Bitter Gourd** (YOLOv8n sangat ringan di CPU), (3) video untuk Auto-Clip dan RabTradebot (tidak perlu hosting model).

## Perlu konfirmasi dari Anda
- Apakah **Road Damage Detection** dan **MyAnemone** punya repo (privat) atau bukti lain?
- Apakah boleh **Project-Comvis** ditampilkan sebagai proyek utama? Konteks tanaman 9 kelas (DM, JAS, K, K_Mg, LS, N, N_K, N_Mg) perlu dijelaskan oleh Anda karena README tidak ada.
- Apakah Auto-Clip dan RabTradebot dikerjakan **sendiri** atau ada kontributor lain? (Terlihat mandiri, tapi mohon dipastikan.)
- Apakah Instagram `rrab.1` mau ditampilkan di situs?
