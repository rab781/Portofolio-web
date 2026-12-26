# Roadmap Pengembangan Portofolio — Mohammad Raihan Rabbani

> Dokumen ini berawal dari audit kode (`src/`, `public/`, `package.json`, `next.config.ts`) per 18 Nov 2026. Bagian 2 menggambarkan kondisi saat audit.
> Status per 19 Des 2026: **halaman utama dan halaman detail proyek sudah ditata ulang dengan arah desain baru (lihat 3.0), detail gerak di bawah hero menyusul pada 5 Des 2026 (lihat Fase 4), lalu ilustrasi hero baru dan foto studio yang bergantian di About pada 19 Des 2026. Audit performa, bundel, dan aksesibilitas pada build produksi lokal sudah dijalankan sebelum kedua perubahan itu (lihat Fase 5). Sudah berjalan di https://rab.my.id lewat Docker dan Cloudflare Tunnel (sejak 2 Des 2026, build terbaru 19 Des 2026), dan alamat lama di Vercel kini mengalihkan permanen ke domain itu.**

---

## 1. Tujuan

1. **Menarik dilihat**: punya satu ide visual yang jelas, bukan campuran banyak gaya.
2. **Ringan dan cepat**: cepat dibuka di HP kelas menengah dan jaringan biasa.
3. **Stabil di semua layar**: HP, tablet, laptop, monitor lebar, dan tetap rapi saat zoom 50%–400%.
4. **Menunjukkan seluruh keahlian**: AI/ML, Computer Vision, Data, Full-stack, Leadership, dengan bukti berupa proyek.
5. **Menghasilkan hasil nyata**: recruiter, dosen, atau klien bisa menghubungi Anda dengan 1–2 klik.

### Target terukur (Definition of Done)

| Metrik | Target |
|---|---|
| Lighthouse Mobile (Performance / A11y / SEO / Best Practices) | ≥ 90 / ≥ 95 / ≥ 95 / ≥ 95 |
| LCP / CLS / INP | < 2,5 s / < 0,1 / < 200 ms |
| JS awal halaman utama (gzip) | < 150 KB |
| Total gambar di atas lipatan | < 300 KB |
| Lebar uji | 320 px – 2560 px |
| Zoom | Desktop (mouse, layar mendatar): layout tidak berubah saat zoom. HP/tablet: dinamis, tanpa scroll horizontal |
| Konten tanpa JS | Teks, link, dan kontak tetap terbaca |

---

## 2. Hasil Audit Kondisi Sekarang

### 2.1 Mengapa terasa berat

| # | Temuan | Lokasi | Dampak |
|---|---|---|---|
| P1 | Seluruh halaman dibungkus `dynamic(..., { ssr: false })`. Semua section ikut menjadi client-only. | `PageShell.tsx`, `HeroClient.tsx` | HTML awal kosong (layar putih), SEO lemah, LCP buruk. Komentar "server-rendered" di kode tidak benar. |
| P2 | Preloader paksa 1,6 s + animasi keluar 0,8 s sebelum konten muncul. | `Preloader.tsx` | Pengunjung menunggu ±2,4 s tanpa alasan. |
| P3 | 4 orb blur 100–130 px berukuran viewport dan fixed di semua halaman, ditambah noise SVG feTurbulence, ditambah `will-change-transform` di semuanya. | `GradientMesh.tsx`, `globals.css` | Beban GPU tinggi, scroll patah-patah di HP. |
| P4 | Efek terus-menerus: potret melayang (Framer Motion infinite), `GeometricShards`, custom cursor dengan `mix-blend-difference`, listener mousemove ganda, 3 baris marquee (Skills). | `HeroClient`, `CustomCursor`, `HeroBackground`, `Skills` | Main thread dan compositor sibuk sepanjang waktu. |
| P5 | Banyak `backdrop-blur` (nav, kartu Experience, kartu Skills) dan `useSpring` scroll di Experience. | `Experience.tsx`, `Navigation.tsx` | Repaint mahal di perangkat low-end. |
| P6 | Gambar proyek terlalu besar: `ecommerce.png` 1,9 MB, `restoration.jpg` 1 MB, `fraud.jpg` 765 KB, `presentation.jpg` 733 KB. `1.png` (317 KB) dan `logo.png` (248 KB) tidak dipakai. | `public/` | Boros bandwidth. |
| P7 | `framer-motion` dipakai di hampir semua komponen, ditambah CSS animasi dan `style jsx`. Ada beberapa sistem animasi yang bercampur. | seluruh `components/` | Bundle besar, perilaku sulit diprediksi. |

### 2.2 Mengapa desain terasa berantakan

| # | Temuan | Dampak |
|---|---|---|
| D1 | Potret dan hero memakai posisi `fixed` dengan hitungan JS berbasis `vh` (`stickyTargetY`, `triggerScroll`). | Rusak saat zoom, resize, atau browser mobile yang bar alamatnya naik-turun. Ini penyebab utama "zoom in/out berpengaruh". |
| D2 | About punya spacer kosong `h-[45vh] md:h-[60vh]` untuk "menampung" potret yang melayang. | Ada ruang kosong besar yang membingungkan. |
| D3 | Terlalu banyak warna dan gaya: biru langit, kuning, oranye, merah, teal, abu. Setiap section punya aksen berbeda (oranye, teal, merah). Latar bergantian putih, abu, hitam, titik-titik, gradient blob. | Tidak ada identitas tunggal, terlihat seperti kumpulan template. |
| D4 | Font body memakai **Barlow Condensed** (font sempit). Heading DM Sans. Ada tambahan `font-serif italic` acak. | Teks panjang melelahkan dibaca, hierarki tidak konsisten. |
| D5 | Urutan menu (Skills, Projects, Experience) tidak sama dengan urutan halaman (Experience, Certificates, Skills, Projects). Certificates tidak ada di menu. | Navigasi membingungkan. |
| D6 | Skills berupa marquee 3 baris yang terus bergerak, kartu 180 px, dan badge "Years" self-rated. Keyframe `-33.33%` padahal daftar digandakan 2x (seharusnya -50%). | Sulit dibaca, loop-nya melompat, tidak ada bukti keahlian. |
| D7 | Proyek ditampilkan sebagai kartu sticky bertinggi tetap 500 px. | Di layar pendek atau zoom besar, konten terpotong atau tumpang tindih. |
| D8 | CSS hero tertulis "Inspired by mindmarket.com". | Perlu identitas visual sendiri. |
| D9 | Dua lockfile (`package-lock.json` dan `pnpm-lock.yaml`), nama paket `nest.js`, README masih template. | Tidak rapi dan berisiko saat deploy. |

### 2.3 Kekurangan isi (konten)

| # | Kekurangan | Kenapa penting |
|---|---|---|
| C1 | **Form kontak tidak mengirim apa pun.** `/api/contact` hanya `console.log`. Pesan pengunjung hilang. | Kehilangan peluang kerja atau kolaborasi. |
| C2 | **Link sosial placeholder**: LinkedIn mengarah ke `linkedin.com`, GitHub ke `github.com`, Twitter ke `twitter.com`. | Terlihat tidak profesional. |
| C3 | Link GitHub 3 dari 4 proyek mengarah ke profil (`github.com/rab781`), bukan repo. Tidak ada demo atau live link. | Klaim proyek tidak bisa diverifikasi. |
| C4 | Gambar proyek tidak sesuai isi. Road Damage memakai `restoration.jpg`, RabTradeBot memakai `fraud.jpg`, `dashboard.jpg` berukuran **0 byte** (rusak). Tidak ada screenshot, hasil model, atau diagram. | Proyek AI paling kuat kalau divisualkan (bounding box, ROC, dashboard). |
| C5 | Metrik tidak baku. "91% accuracy" untuk object detection sebaiknya mAP/precision/recall. Hasil proyek coffee leaf tidak punya angka. | Kredibilitas teknis. |
| C6 | Statistik About rusak: angka "2+" tidak punya label yang menempel (label "Projects Shipped" terpisah di kolom lain). Hanya 1 statistik. Ada typo "Artifical". | Terlihat tidak selesai. |
| C7 | Skills tidak lengkap dan tidak sinkron. Ikon React, Next.js, TypeScript, Docker, Streamlit, Laravel sudah ada di kode tetapi tidak ada di `skills.ts`. Tidak ada PyTorch/OpenCV, FastAPI, SQL tooling, BI/visualisasi, MLOps. Soft skill diberi "advanced N tahun". | Keahlian yang sebenarnya tidak terlihat. |
| C8 | Tidak ada section **Education**, **status ketersediaan** (open to intern/freelance), **research/publikasi**, **lomba/penghargaan**, atau **rekomendasi/testimoni** (dosen, lab). | Recruiter butuh info ini dalam 10 detik pertama. |
| C9 | Tidak ada halaman atau tombol **Resume** yang jelas di hero. CV hanya 6 KB (cek apakah isinya sudah lengkap dan terkini). | CTA utama recruiter. |
| C10 | SEO dan sharing: tidak ada OG image, `sitemap`, `robots`, structured data (Person), ikon/favicon yang sesuai. `lang="en"` tetapi nama sertifikat berbahasa Indonesia. | Preview link di WhatsApp/LinkedIn kosong, sulit ditemukan di Google. |
| C11 | Nomor telepon pribadi tampil terbuka. | Risiko spam. Pertimbangkan tombol WhatsApp atau tampil setelah klik. |
| C12 | Tidak ada analytics ringan (misalnya Vercel Analytics atau Plausible). | Tidak bisa tahu section mana yang dibaca. |

---

## 3. Arah Desain

### 3.0 Arah yang berlaku (2 Des 2026)
- **Referensi:** bahasa visual mindmarket.com (blok warna penuh per bagian, judul besar, kartu navigasi melayang, sudut membulat). Ilustrasi, logo, dan teks mereka tidak disalin.
- **Hero:** berpusat pada teks (nama + satu kalimat) dengan satu ilustrasi karakter dari pemilik (`public/hero-character.webp`, menggantikan karakter SVG pada 19 Des 2026). Tanpa tombol. Latar oranye dengan lingkaran konsentris, parallax saat scroll, dan karakter yang condong mengikuti mouse.
- **Foto:** About memakai tiga foto studio di lingkaran berwarna, dengan kepala menyembul keluar lingkaran (19 Des 2026, lihat Fase 4).
- **Ikon tab:** huruf "R" krem dengan titik oranye di kotak gelap, senada dengan logo "RAB." di navigasi (19 Des 2026).
- **Bagian lain:** About (krem), Experience (hijau), Education (krem), Certifications (biru), Skills (gelap), Selected Work (kartu warna), Contact (kuning, "Let's connect").
- **Font:** Bricolage Grotesque (judul) dan Inter (isi).
- **Zoom desktop dikunci** atas permintaan pemilik: ukuran akar mengikuti viewport. Konsekuensinya, pengunjung desktop tidak bisa memperbesar teks lewat zoom (bertentangan dengan WCAG 1.4.4).
- **Deploy:** ke server sendiri.

> Subbagian 3.1–3.5 di bawah adalah **usulan awal** dan sudah digantikan oleh 3.0.

### 3.1 Referensi Awwwards
Daftar referensi yang sudah saya verifikasi ada di **[`docs/REFERENCES.md`](./REFERENCES.md)**. Silakan cek satu per satu dan pilih 2–3 yang Anda suka; pilihan itu akan menentukan arah visual final.

> Koreksi: versi awal dokumen ini menulis Tom de Koning sebagai SOTD 14 Nov 2026. Itu salah (tanggal tersebut milik situs lain di daftar yang sama). Status penghargaan Tom de Koning belum saya verifikasi.

### 3.2 Konsep: "Seeing like a machine"
Anda AI Engineer yang fokus Computer Vision (YOLOv8, deteksi penyakit daun), jadi motif visualnya diambil dari **output deteksi objek**:

- Kotak bounding-box tipis dengan label kecil, misalnya `engineer 0.97`, `builder 0.94`, untuk membingkai judul, kartu proyek, dan hover.
- Label mikro bergaya monospace (indeks `01 / 05`, koordinat, confidence).
- Hero: nama sangat besar, dengan bounding-box yang "memindai" nama saat pertama dimuat dan mengikuti pointer secara halus di desktop.

Ini unik untuk Anda, ringan (CSS/SVG, tanpa WebGL), dan langsung mengkomunikasikan keahlian sebelum orang membaca apa pun.

### 3.3 Sistem desain
| Elemen | Usulan |
|---|---|
| Palet | Satu latar netral hangat (`#F4F1EA`), tinta (`#0E0E0C`), **satu** aksen (oranye Anda, sekitar `#FF6A1F`/`#FFA239` yang diuji kontrasnya). Mode gelap opsional pada Fase 5. Hapus biru, kuning, merah, teal. |
| Tipografi | Display: grotesk tegas (mis. Space Grotesk / Bricolage Grotesque). Body: sans mudah dibaca (mis. Inter/Geist), **bukan** font condensed. Label: monospace (mis. JetBrains Mono). Semua lewat `next/font`, maksimal 3 keluarga. |
| Ukuran | Tipografi fluid `clamp()` dengan satuan `rem`. Spasi dengan skala tetap (4/8/12/16/24/40/64/96). |
| Grid | 12 kolom di desktop, 4 kolom di HP, `max-width` dalam `rem`/`ch`. |
| Komponen | Tombol, tag, kartu proyek, baris pengalaman, input form, semuanya 1 gaya dan state lengkap (hover, focus, active, disabled, error). |

### 3.4 Urutan section (satu alur cerita)
1. **Hero**: nama, satu kalimat nilai ("AI Engineer — computer vision & data"), status ketersediaan, CTA *Lihat proyek* dan *Unduh CV*, foto/ilustrasi.
2. **Selected Work**: daftar proyek besar bergaya indeks (nomor, judul, tag, tahun) dengan preview gambar saat hover (desktop) atau kartu vertikal (HP).
3. **About**: 2 paragraf singkat + 3–4 statistik berlabel.
4. **Skills**: dikelompokkan menurut bidang, setiap skill ditautkan ke proyek sebagai bukti. Tanpa marquee.
5. **Experience & Leadership**: timeline vertikal sederhana (tanpa glassmorphism).
6. **Education, Certifications, Research**: ringkas, satu section.
7. **Contact + Footer**: email, WhatsApp, form yang benar-benar terkirim, link sosial asli.

### 3.5 Gerak (motion)
- **Prinsip**: gerak hanya untuk menjelaskan urutan, bukan dekorasi terus-menerus.
- **Tumpukan**: GSAP + ScrollTrigger untuk hero dan 1–2 sequence; **Lenis** sebagai satu-satunya smooth-scroll, aktif hanya di desktop pointer-halus; reveal sederhana lewat CSS.
- **Aksesibilitas**: hormati `prefers-reduced-motion` (tampilkan keadaan akhir langsung), HP/touch memakai scroll native.
- **Tanpa**: preloader paksa, cursor kustom global, orb blur, efek terus-menerus di luar layar.
- **Three.js/WebGL**: *tidak* dipakai (berat untuk HP, tidak sepadan). Efek bounding-box cukup CSS/SVG.

---

## 4. Fase Pengerjaan

### Fase 0 — Audit dan Roadmap ✅
- [x] Audit kode, aset, dan konten
- [x] Dokumen roadmap ini

### Fase 1 — Keputusan dan Inventaris Konten (±1–2 hari)
**Keputusan yang sudah diambil (18–30 Nov 2026):**
- [x] Tujuan utama: **magang / mencari kerja (posisi target: AI Engineer)**. CTA utama: *Unduh CV*, *View Selected Work*, dan *Hubungi saya*. Fokus konten: proyek AI/CV, metrik, dan pengalaman organisasi.
- [x] Bahasa: **Indonesia + Inggris** (toggle — dijadwalkan pada fase berikutnya; konten utama sementara bahasa Inggris).
- [x] Foto profesional **ditunda**. Hero memakai karakter SVG (`HeroScene`) dan About memakai ilustrasi kartun di slot foto (`MagneticPortrait`), keduanya mudah diganti nanti. Sudah diganti pada 19 Des 2026: hero memakai ilustrasi baru dan About memakai foto studio (PR #410).
- [x] Link terkonfirmasi: GitHub `github.com/rab781`, LinkedIn `linkedin.com/in/mohammadraihanrabbani/`, Email `raihanrabbani199@gmail.com` (typo sudah diperbaiki), Instagram `rrab.1`. Nomor WA/telepon dihapus dari halaman kontak demi privasi.
- [x] Referensi desain dipilih: **#1 Artem Shcherban, #2 Brandon Yasin, #6 Sean Currlin** (lihat `docs/REFERENCES.md`).
- [x] Seleksi proyek: lihat **`docs/PROJECT_SELECTION.md`**. Tier A: Deteksi-Daun-kopi, Project-Comvis, SIMT-Kompetisi-Explorer, Auto-Clip, RabTradebot.
- [x] Konfirmasi nasib proyek: Road Damage Detection dikonfirmasi sebagai proyek terpisah mata kuliah Deep Learning; RabTradebot belum ada metrik backtest.
- [x] Data akademik dilengkapi: Universitas Jember, S1 Sistem Informasi Semester 7 (Aug 2023 – Present), GPA 3.89/4.00, 1st Place National Abdidaya Ormawa 2025, TOEFL 500.

**Masih butuh input (untuk tahap rilis/demo):**
- [ ] Kumpulkan screenshot asli / bukti deployment proyek (saat ini memakai ilustrasi konseptual WebP sementara) serta demo Hugging Face Spaces untuk Deteksi-Daun-kopi.
- [x] Hapus nomor HP dari `public/CV - Mohammad Raihan Rabbani.pdf` (2 Des 2026). Nomor dan tanda "|" di sebelahnya dihapus dari isi PDF (bukan ditutup kotak, jadi tidak bisa dicari atau disalin), 99 teks lainnya tidak berubah, dan email serta tautan di baris itu hanya bergeser agar tetap di tengah. Berkas di `public/` sudah diganti (6101 → 5920 byte) dan sudah tayang di `rab.my.id` maupun `vercel.app` (dicek 2 Des 2026: `Content-Length` 5920 di keduanya).
- [x] Sisa isi PDF CV dirapikan (2 Des 2026). "Start Date Missing" (proyek Road Damage Detection), "Issue Date Missing" (sertifikat Basic Data Science), dan tanda "|" yang menggantung di ujung baris kontak pertama dihapus dari isi PDF; baris kontak itu ditengahkan ulang, dan proyek serta sertifikat tersebut kini tampil tanpa tanggal. Dicek: 6 dari 99 teks dihapus, 3 teks di baris kontak hanya bergeser 4 pt ke kanan agar baris tetap di tengah, dan 90 lainnya identik (teks, huruf, ukuran, posisi), render piksel demi piksel hanya berbeda di tiga baris itu, dan berkasnya terbuka di tiga mesin PDF (Xpdf, Windows, dan penampil PDF Chromium). Sumber PDF (react-pdf) tidak ada di repo ini dan tidak ikut diubah: kalau tanggalnya diketahui, isi di sumber, dan ulangi perubahan ini di sana agar tidak hilang saat CV diterbitkan ulang. PDF di `public/` menjadi 5843 byte (sebelumnya 5920), lalu 5829 byte setelah alamatnya diganti (butir berikutnya). Data situs sudah mengikuti CV (16 mata praktikum, BEM sejak Des 2025).
- [x] Alamat portofolio di CV diganti dari `https://mohammad-raihan-rabbani.vercel.app/` ke `https://rab.my.id` (2 Des 2026). Alamat lama tetap terbuka karena sejak PR #401 dialihkan (308), tetapi alamat resminya `rab.my.id`. Dicek: 1 dari 93 teks diganti (teks, lebar, dan posisi tengahnya: empat baris di isi halaman) dan 92 lainnya identik, teks PDF tidak lagi memuat "vercel", render piksel hanya berbeda di baris kontak kedua, dan berkasnya terbuka di tiga mesin PDF (Xpdf, Windows, dan penampil PDF Chromium). Baris kontak tetap dua baris (email | LinkedIn, lalu alamat di tengah); menyatukannya ke satu baris berarti menggeser seluruh isi halaman ke atas, jadi tidak dilakukan di PDF. PDF di `public/` kini 5829 byte (sebelumnya 5843), dan sudah tayang di `rab.my.id` (dicek 3 Des 2026 setelah deploy ulang: `Content-Length` 5829). Alamat di sumber react-pdf (di luar repo ini) belum diganti: ulangi di sana bersama perubahan lainnya.
- [x] Akun Resend dan domain server sudah ada: `RESEND_API_KEY` terisi di `.env` dan situs berjalan di `rab.my.id` (2 Des 2026). Domain `rab.my.id` sudah diverifikasi di Resend dan pengirimnya `contact@rab.my.id`. Pengiriman lewat form sudah dicoba di domain publik dan pesannya masuk Inbox Gmail (lihat Fase 6).

### Fase 2 — Fondasi Teknis dan Pembersihan (±1–2 hari)
- [x] Pilih satu package manager (`npm` / `package-lock.json`), ganti nama paket (`portofolio-web`), perbarui `README.md` & `.env.example`.
- [x] Hapus aset tak terpakai (`1.png`, `logo.png`, `*.svg` bawaan Next, `dashboard.jpg` kosong, gambar lama tak sesuai, `docs/mindmarket-fonts.md`, komponen legacy tak terpakai).
- [x] Siapkan gambar preview proyek konseptual berformat WebP (< 30 KB per gambar) sambil menunggu screenshot deploy asli.
- [x] Rancang ulang struktur: `PageShell` menjadi **Server Component** tanpa `dynamic(ssr:false)` dan tanpa Preloader paksa.
- [x] Siapkan token desain (`@theme` Tailwind: `#F4F1EA`, `#0E0E0C`, `#FF6A1F`) dan font via `next/font` (`Space Grotesk`, `Inter`, `JetBrains Mono`).
- [x] Siapkan CI ringan (`.github/workflows/ci.yml`): `lint`, `typecheck`, `test`, `build` pada setiap PR.

### Fase 3 — Desain dan Bangun Ulang Halaman (±4–6 hari)
- [x] Hero baru (tanpa `fixed` + hitungan `vh`; `min-height: 100svh`; nama, satu kalimat termasuk status magang, dan satu karakter). Akses CV lewat tombol Resume di navigasi desktop dan tombol di About.
- [x] Navigasi baru (urutan menu = urutan halaman, menu mobile responsif yang dapat diakses keyboard).
- [x] Selected Work: indeks proyek + halaman detail case study (`Next Case Study` + label ilustrasi konseptual).
- [x] About (statistik nyata, tanpa spacer kosong), Skills (grid kategorikal tanpa marquee), Experience, Education & Achievements, Contact/Footer.
- [x] Hapus komponen lama yang tidak dipakai (`GradientMesh`, `GeometricShards`, `CustomCursor`, `Preloader`, `DecryptedText`, `CircularBadge`, `ScrollLine`, `useScrollAnimation`, `bezier`), dan perbarui tes.
- [x] Tata ulang About sampai Contact mengikuti arah 3.0; konten terbaca tanpa JavaScript.
- [ ] Uji visual lintas breakpoint (320–2560 px) & zoom (50%–400%) di browser nyata. Simulasi ukuran viewport sudah dicek; zoom Ctrl +/- sungguhan dan perangkat asli belum.
- [x] Pastikan tinggi tidak dipatok px (hapus `h-[500px]`), gunakan `min-h`, `aspect-ratio`, `clamp()`, dan `@media (prefers-reduced-motion: reduce)`.

### Fase 4 — Gerak dan Interaksi (±2–3 hari)
> Hero sudah punya parallax scroll dan gerak mengikuti mouse, digerakkan lewat variabel CSS (tanpa framer-motion, lihat Fase 5), dan bagian di bawahnya kini punya detail gerak CSS (PR #408). Butir lama di fase ini disusun untuk arah sebelum 3.0 dan sudah tidak berlaku: intro bounding-box yang memindai nama (konsep 3.2), hover preview pada indeks proyek (kini kartu proyek dengan cover yang memperbesar saat hover), serta Lenis + ScrollTrigger (gerak sengaja CSS saja, tanpa dependensi baru).

- [x] Detail gerak di bawah hero (PR #408, digabung 3 Des 2026, tayang 5 Des 2026; lihat Fase 6). Semuanya CSS, tanpa dependensi atau komponen baru, dengan dua kurva gerak di tema: `--ease-pop` (sedikit melompat) dan `--ease-glide` (melambat di akhir). Blok section naik dan memudar saat masuk layar lewat animasi gulir CSS (`animation-timeline: view()`, tanpa JavaScript), item yang bersebelahan dibuat berurutan lewat `--i`, judul section naik dengan sedikit miring, dan gelombang di bawah "Let's connect" tergambar saat digulir. Tombol terangkat 2 px saat hover dan mengecil saat ditekan. Navigasi mendapat garis progres gulir di tepi bawahnya, menu mobile yang tautannya muncul satu per satu, serta hover pada logo dan chip Resume. Cover proyek memperbesar perlahan dengan gelembung panah, kartu sertifikat terangkat dan sedikit miring, dan tautan "Back to selected work" serta judul "Next case study" mendapat garis bawah yang tergambar dari kiri. Header halaman case study sengaja tidak di-reveal karena berada di atas lipatan dan memuat gambar prioritas. Semua animasi berada di dalam `prefers-reduced-motion: no-preference`, animasi gulir juga di dalam `@supports (animation-timeline: view())`, dan efek hover di dalam `(hover: hover)`, jadi browser tanpa dukungan, pengunjung yang meminta gerak minimal, dan layar sentuh melihat konten dalam keadaan akhirnya. Tidak ada animasi yang berulang, jadi kontrol jeda tidak diperlukan. Dicek di Chromium headless 158 (beranda di 1440×900 dan 390×844, satu halaman case study, dan build produksi): tidak ada elemen yang tertinggal tersembunyi di titik gulir mana pun, dengan gerak minimal tidak ada animasi yang berjalan, dan konsol beranda bersih.
- [x] Potret bergantian di About (PR #410, 19 Des 2026). Tiga foto studio berganti tiap 4 detik selama minimal setengah potret terlihat, dengan warna lingkaran ikut berubah (ungu, kuning, biru). Rotasi berhenti saat potret di-hover atau difokus, foto bisa diganti lewat klik/tap pada foto atau tiga titik di bawahnya, dan ada tombol jeda karena rotasinya tidak berhenti sendiri (WCAG 2.2.2). Dengan `prefers-reduced-motion` foto tidak berganti sendiri. Diuji dengan Jest (10 tes di `MagneticPortrait.test.tsx`) dan di Chromium; Safari, Firefox, dan perangkat nyata belum.
- [x] Empat karakter di jalur Experience diganti ilustrasi baru bergaya hero (26 Des 2026): `public/journey/*.webp`, dibuat dengan AI memakai ilustrasi hero sebagai acuan, latarnya dipotong, dan dimuat lazy. Lingkaran dan elemen kecilnya tetap SVG.
- [x] Jalur Experience hanya berupa pita kuning selebar lingkaran karakter (26 Des 2026): garis pemandu gelap dan bola hitam-putih dihapus. Baru dicoba di Chromium.
- [x] Kartu proyek menumpuk saat digulir (22 Des 2026): kartu berhenti di layar, kartu berikutnya menimpanya, dan kartu yang tertimpa diam sehingga tepinya tetap terlihat (24 Des 2026: hanya kartu yang datang yang bergerak, seperti mindmarket, supaya lebih mulus). Berbeda dengan kartu sticky lama (D7), tingginya tidak dipatok: `CardPile.tsx` mengukur kartu tertinggi, dan kartu yang lebih tinggi dari layar baru berhenti setelah ujung bawahnya terlihat. Dicek di 10 ukuran layar (Chromium). `prefers-reduced-motion` dan tanpa JavaScript tetap menampilkan daftar biasa. Sekalian diperbaiki: tautan navigasi ke Projects dulu berhenti sekitar 760 px terlalu jauh karena padding section terhitung dua kali di `.section-defer`.
- [x] Scroll roda mouse dihaluskan dengan Lenis (24 Des 2026): `SmoothScroll.tsx`, dimuat setelah halaman tampil dan hanya untuk mouse. Layar sentuh dan `prefers-reduced-motion` memakai scroll bawaan browser dan tidak mengunduhnya.
- [x] Jalur perjalanan di Experience (24 Des 2026): urutan dari peran terlama ke terbaru, jalur kuning tergambar mengikuti scroll (`JourneyPath.tsx`), dan empat karakter SVG buatan sendiri (`JourneyCharacters.tsx`) serta kartunya muncul satu per satu. Tidak ada skrip yang berjalan saat menggulir. Browser tanpa dukungan `ViewTimeline` dan `prefers-reduced-motion` langsung menampilkan jalur utuh.
- [ ] Gerak baru belum diuji di Safari, Firefox, dan perangkat nyata, dan kelancaran geraknya belum dinilai (pengecekan memakai gambar diam, bukan rekaman). Animasi gulir baru terbukti jalan di Chromium saja. Di browser tanpa `animation-timeline` konten dirancang tampil langsung tanpa animasi, tetapi itu belum dicoba. Lihat juga uji lintas browser di Fase 6.
- [ ] (Opsional) Transisi halaman antar case study yang halus.

### Fase 5 — Performa, Aksesibilitas, SEO (±2 hari)
- [x] Audit Lighthouse pada build produksi lokal (2 Des 2026, Lighthouse 13.6, mobile dengan simulasi CPU 4× lebih lambat). Performance mobile median **92,5** (6 run, rentang 87–98; sebelum perbaikan ±82), Accessibility / Best Practices / SEO **100**, LCP ±0,9–1,0 s, CLS 0,035, TBT median 344 ms (sebelumnya 660–980 ms). Desktop 100 / 100 / 100 / 100. Penyebab yang diperbaiki: animasi hero yang berjalan terus (kini berhingga dan baru mulai saat browser idle), `framer-motion` (dibuang), dan layout bagian bawah layar yang dihitung sekaligus (kini `content-visibility: auto`). Hasil antar-run naik-turun ±5 poin, dan sekali terukur 77 di luar pola. INP tidak bisa diukur di lab.
- [ ] Sisa catatan Lighthouse yang sengaja belum dikerjakan karena dampaknya kecil: CSS 10 KB memblokir render ±160 ms (bisa dicoba `experimental.inlineCss`), "JavaScript lama" 11 KB berada di chunk runtime Next (bukan kode sendiri), dan CLS 0,035 akibat pertukaran font web (di bawah ambang 0,1).
- [x] Lighthouse pada domain publik `https://rab.my.id` (2 Des 2026, 2 run mobile dan 1 desktop): Performance mobile 84 dan 88, desktop 99. Accessibility 100 dan SEO 100. Best Practices **81** (lokal 100). LCP 1,1–1,3 s, CLS 0, waktu respons dokumen 120 ms. Selisih dari hasil lokal berasal dari skrip yang disuntikkan Cloudflare, bukan dari kode situs: `cdn-cgi/challenge-platform/.../main.js` (JavaScript Detections) memakai API usang (itu satu-satunya penyebab skor 81), menambah ±0,5 detik kerja main thread (TBT 470–640 ms, lokal 344 ms), ditambah `beacon.min.js` (Web Analytics) dan `email-decode.min.js`. Jika skor ini penting, matikan JavaScript Detections di Cloudflare (Security → Bots) dan Web Analytics bila tidak dipakai. Konsekuensinya, deteksi bot dari Cloudflare berkurang.
- [ ] Ukur ulang setelah mengubah pengaturan Cloudflare di atas (jika dilakukan), dan cek PageSpeed Insights. Versi Vercel kini mengalihkan permanen ke `rab.my.id` (lihat Fase 6), jadi dua versi itu tidak akan sama-sama terindeks. `alternates.canonical` per halaman tinggal pelengkap. Angka Lighthouse di atas diambil sebelum detail gerak (PR #408) tayang pada 5 Des 2026 serta sebelum gambar hero dan potret baru (PR #410), dan belum diukur ulang sesudahnya.
- [x] Analisis bundle (`@next/bundle-analyzer`) dan buang `framer-motion`: gerak hero, navigasi, potret, dan carousel sekarang CSS + variabel CSS. JS awal halaman utama menurut `next build` turun dari 163 KB menjadi **119 KB** (target < 150 KB). Sisa chunk besar adalah runtime React/Next (53 KB + 46 KB) dan tidak bisa dikecilkan dari sisi aplikasi. Mengubah `browserslist` ke browser modern sudah dicoba dan tidak mengubah ukuran chunk, jadi tidak dipakai.
- [x] `next/image` dengan `sizes`, `priority` hanya untuk gambar hero, lazy untuk sisanya.
- [x] A11y pada build produksi lokal (2 Des 2026), tolok ukur: aturan proyek (teks ≥ 4,5:1) dan WCAG 2.2 AA untuk sisanya. Kontras diukur sebagai pasangan teks/latar, fokus terlihat di semua kontrol, urutan Tab mengikuti urutan baca, label form, skip link, nama aksesibel (logo, tombol ikon, tautan CV), bahasa bagian berbahasa Indonesia (`lang="id"` pada judul sertifikat), target ≥ 24 px, dan animasi dibuat terbatas (≤ 5 detik, WCAG 2.2.2). Menu mobile ditutup dengan Escape dan fokus kembali ke tombolnya.
- [ ] A11y yang belum bisa dinilai: pembaca layar (NVDA/VoiceOver), Safari dan Firefox, perangkat nyata, dan zoom Ctrl +/- sungguhan. Kekurangan yang diketahui dan disengaja: zoom desktop dikunci (WCAG 1.4.4 dan 1.4.10), lihat 3.0 dan bagian 6.
- [x] SEO: metadata per halaman, `opengraph-image.tsx`, `sitemap.ts`, `robots.ts`, JSON-LD `Person`.
- [x] Ikon sendiri menggantikan segitiga bawaan Next.js (19 Des 2026): `src/app/favicon.ico` (16, 32, dan 48 px), `src/app/icon.svg`, dan `src/app/apple-icon.png` (180 px, untuk layar utama iPhone).
- [ ] Mode gelap (opsional) dan toggle bahasa (Indonesia + Inggris).
- [ ] Analytics ringan.

### Fase 6 — Fitur Kontak yang Berfungsi dan Rilis (±1 hari)
- [x] Form kontak mengirim email sungguhan via Resend REST API + validasi server + proteksi spam (honeypot + rate-limit per IP). API key lewat environment variable (`RESEND_API_KEY`).
- [x] Tombol email langsung + copy; nomor telepon mentah sudah dihapus dari halaman kontak.
- [ ] Uji lintas browser (Chrome, Safari iOS, Firefox, Samsung Internet) dan perangkat nyata. Animasi gulir baru (PR #408) baru dicoba di Chromium.
- [x] Siapkan deploy Docker ke server sendiri: `NEXT_PUBLIC_SITE_URL` saat build, `.env` ke container, `.env*` di luar image, pengguna non-root, healthcheck, dan batas form kontak lewat `CF-Connecting-IP` (lihat `docs/DEPLOY.md`). Build image sudah diuji lokal (2 Des 2026): berhasil, halaman baru tampil, berjalan non-root, healthcheck `healthy`. Pengujian dengan `.env` asli dan Cloudflare Tunnel ada di butir berikutnya.
- [x] Deploy ke server sendiri berjalan (2 Des 2026): container `healthy` dengan image baru dan `.env` terisi. `https://rab.my.id` menyajikan desain baru lewat Cloudflare, http dialihkan ke https, `robots.txt` dan `sitemap.xml` (8 URL) memakai domain sendiri, `og:url` dan `og:image` bernilai absolut di domain sendiri, serta halaman proyek, PDF CV, `opengraph-image` (PNG), dan halaman 404 membalas dengan benar.
- [x] `docker compose logs --tail 50` tidak memuat error berulang (2 Des 2026: hanya baris start Next.js 15.3.8, container `healthy`).
- [x] Prasyarat teknis pratinjau tautan (2 Des 2026): dengan user agent WhatsApp, LinkedIn, Facebook, X (Twitter), dan Slack, halaman utama membalas 200 dengan tag Open Graph lengkap, dan ke-8 URL di sitemap (dicek dengan user agent LinkedIn) membalas 200 dengan `og:title`, `og:description`, dan `og:image`. Gambar pratinjau (PNG 1200×630, 42 KB) bisa diunduh, `twitter:card` bernilai `summary_large_image`, dan `robots.txt` mengizinkan semua crawler.
- [x] Pesan dari form kontak masuk Inbox, bukan spam (2 Des 2026). Uji pertama lewat `https://rab.my.id/#contact` terkirim (`POST /api/contact` membalas 200, banner sukses, log bersih), tetapi pesannya masuk **folder spam** karena pengirimnya `onboarding@resend.dev` (domain uji bersama milik Resend). Perbaikannya: domain `rab.my.id` diverifikasi di Resend (record DKIM dan CNAME `send` yang diminta Resend ditambahkan di Cloudflare dengan mode DNS only), `RESEND_FROM_EMAIL` diganti ke `Portfolio Contact <contact@rab.my.id>`, lalu container dibuat ulang dengan `docker compose up -d --force-recreate` (tanpa build ulang). Uji ulang lewat form di `rab.my.id` membalas 200 dan pesannya masuk **Inbox** Gmail dengan pengirim `contact@rab.my.id`.
- [ ] (Opsional) Tambahkan DMARC untuk `rab.my.id`: TXT `_dmarc` berisi `v=DMARC1; p=none;` di Cloudflare. Record ini hanya memantau dan tidak menolak pesan apa pun. Belum ada (dicek 2 Des 2026) dan pesan uji tetap masuk Inbox tanpanya, jadi ini pelengkap konfigurasi pengirim, bukan perbaikan yang mendesak.
- [ ] Lihat tampilan pratinjau yang sebenarnya: tempel `https://rab.my.id` di WhatsApp dan di LinkedIn Post Inspector (memaksa LinkedIn memuat ulang cache). Cache pratinjau WhatsApp bisa lama.
- [x] Alamat lama di Vercel dialihkan ke domain sendiri (2 Des 2026, PR #401). `mohammad-raihan-rabbani.vercel.app` kini membalas **308** ke `https://rab.my.id` dengan path dan query ikut terbawa. Sudah dicek langsung untuk halaman utama, halaman proyek dengan query, PDF CV, `robots.txt`, `sitemap.xml`, dan `POST /api/contact`, sedangkan `rab.my.id` tetap 200. Aturannya (`redirects()` di `next.config.ts`) hanya cocok dengan host Vercel itu, jadi tidak membuat loop dan tidak memengaruhi preview Vercel lain. Dengan begitu pengunjung tidak lagi bertemu form di salinan Vercel, yang tidak punya `RESEND_API_KEY` (membalas 503) dan batas lajunya mudah penuh (membalas 429). Nilai bawaan `NEXT_PUBLIC_SITE_URL` di `layout.tsx`, `robots.ts`, `sitemap.ts`, dan `.env.example` yang tadinya masih alamat Vercel sudah diganti ke `https://rab.my.id` (3 Des 2026). Di Docker itu memang tidak berpengaruh karena variabel tersebut wajib diisi saat build; yang berubah hanya nilai bawaan saat variabelnya kosong dan contoh di `.env.example`.
- [x] Build tidak lagi bergantung pada Google Fonts (2 Des 2026, PR #403). Sebelumnya CI gagal dua kali di langkah build (`TypeError: Cannot read properties of null (reading '1')` dari loader `next/font/google`) lalu lulus pada percobaan ketiga tanpa perubahan kode. Penyebabnya bug upstream (vercel/next.js#99114): Google Fonts sesekali mengirim URL font tanpa ekstensi, dan loader di Next 15.3.8 tidak bisa membacanya; perbaikannya baru ada di Next 16.4.3 ke atas. Solusinya: font disimpan di repo (`src/app/fonts/`: subset `latin` apa adanya dari Google, `OFL.txt`, dan README asal-usulnya) dan dimuat lewat `next/font/local` dengan nama variabel CSS yang sama. Sudah dicek: build dengan proxy mati dan tripwire jaringan lulus (16/16 halaman) tanpa satu pun koneksi keluar, sedangkan kode lama gagal di kondisi yang sama; ketiga berkas byte-identik dengan yang dipakai build lama; tipografi 0 beda pada 204 elemen teks beranda dan 39 elemen halaman proyek; dan CI `verify` di Node 20 lulus. Hanya subset `latin` yang dibundel, jadi teks di luar itu (mis. Cyrillic atau Vietnam) butuh berkas subset tambahan (lihat README di `src/app/fonts/`).
- [x] Image Docker sudah di-deploy ulang dengan font lokal (2 Des 2026). Deploy dari folder proyek di `master` berhasil, jadi ini uji pertama build Docker tanpa unduhan font. Dicek dari luar: `https://rab.my.id` membalas 200 dan HTML-nya tidak menyebut `fonts.googleapis.com` maupun `fonts.gstatic.com`. CSS-nya memuat satu `@font-face` per bobot sesuai `layout.tsx` (`bricolage` 600, 700, 800; `inter` 400, 500, 600, 700; `jetbrainsMono` 400, 500, 700), dan ketiga berkas woff2 (Bricolage 41.236 byte, Inter 48.432, JetBrains Mono 31.340) disajikan dari `rab.my.id` sendiri dengan ukuran yang sama dengan berkas di `src/app/fonts/`. Di browser, judul beranda memakai Bricolage bobot 800 dan teks isi memakai Inter bobot 500, keduanya berstatus `loaded`.
- [x] Detail gerak di-deploy (5 Des 2026). `master` di `0e6138d` (PR #408) dibangun ulang dengan `docker compose up -d --build` dari folder proyek, dan container `web-portofolio` kembali `healthy`. Dicek dari luar: berkas CSS yang disajikan berganti dari `d249d61204b0133b.css` (tanpa `animation-timeline`) ke `2869096ecdd14e00.css` (5 kemunculan), sama persis dari container (`127.0.0.1:3000`) maupun lewat `rab.my.id`. Beranda dan ketujuh halaman proyek membalas 200, `robots.txt` menunjuk ke sitemap `rab.my.id`, dan alamat Vercel lama tetap membalas 308 ke `rab.my.id`. Di Edge 158 headless (Chromium 158), beranda digulir penuh (11.597 px) tanpa pesan error atau peringatan di konsol. Di halaman coffee-leaf-detection terhitung 9 elemen reveal dan 2 tautan `.link-draw`, tidak ada elemen yang tertinggal tersembunyi di enam titik gulir, dan garis bawah "Next case study" tergambar saat di-hover. Safari, Firefox, dan perangkat nyata belum diuji.

- [x] Ilustrasi hero baru dan potret bergantian di-deploy (19 Des 2026). `master` di `1a300c0` (PR #410) dibangun ulang dengan `docker compose up -d --build` dari folder proyek, dan container `web-portofolio` kembali `healthy`. Image sebelumnya disimpan sebagai `portofolio-web:previous` kalau perlu kembali. Dicek dari luar: `https://rab.my.id` membalas 200, HTML-nya memuat potret baru dan tidak lagi memuat `cartoon-pose`, `hero-character.webp` (80.846 byte) serta ketiga potret (55.252, 62.400, dan 70.138 byte) membalas 200, dan di Edge headless 1280×800 bagian hero dan About tampil tanpa error halaman dan tanpa scroll horizontal. Safari, Firefox, dan perangkat nyata belum diuji.

### Fase 7 — Perawatan Berkelanjutan (opsional)
- [ ] Section "Notes/Blog" singkat (tulisan teknis tentang proyek, SEO jangka panjang).
- [ ] Tambah proyek baru dan perbarui metrik setiap selesai.
- [ ] Tinjau analytics tiap bulan dan sesuaikan konten.

---

## 5. Quick Wins (status per 30 Nov 2026)

1. ✅ Ganti link sosial placeholder dengan URL asli (C2) + perbaiki typo email `raihanrabbani199@gmail.com`.
2. ✅ Perbaiki gambar proyek yang salah atau rusak (`dashboard.jpg` 0 byte dihapus; 6 cover ilustrasi konseptual WebP disiapkan sementara sambil menunggu screenshot deploy asli).
3. ✅ Matikan Preloader, `GradientMesh`, `CustomCursor`, dan hapus `dynamic(ssr:false)` agar HTML awal langsung ter-render.
4. ✅ Hubungkan `/api/contact` ke layanan email Resend (C1) + honeypot + rate limit (tinggal pasang `RESEND_API_KEY` saat deploy).
5. ✅ Gunakan gambar WebP ringan (< 30 KB untuk cover konseptual proyek, 109 KB untuk `coffee.webp`).
6. ✅ Perbaiki label statistik About (Projects, GPA 3.89, 16 Lab Courses, disamakan dengan CV), perbaiki `Skills` tanpa marquee melompat.
7. ✅ Sinkronkan urutan menu dengan urutan halaman dan tambahkan Education & Achievements (Universitas Jember Sem 7, Abdidaya Ormawa 2025).

---

## 6. Risiko dan Keputusan Terbuka

| Item | Catatan |
|---|---|
| Ketersediaan bukti proyek | Screenshot deploy asli belum tersedia; sementara memakai ilustrasi konseptual berlabel jelas. Segera ganti dengan screenshot asli setelah proyek di-deploy. |
| Foto vs ilustrasi | Diputuskan 19 Des 2026: hero memakai ilustrasi dan About memakai tiga foto studio. Gambar About yang lama (`public/cartoon-pose.png`) tidak dipakai lagi dan masih ada di repo. |
| Zoom desktop | Layout dikunci, sehingga teks tidak bisa diperbesar lewat zoom. Kompromi yang mungkin: kunci hanya sampai 150%. |
| Bahasa | Konten saat ini berbahasa Inggris; toggle ID + EN dapat ditambahkan pada iterasi berikutnya. |
| Scope gerak | Efek berat (`GradientMesh`, `Preloader`, `CustomCursor`, marquee) sudah dihapus dan `prefers-reduced-motion` dihormati. Detail gerak baru (PR #408) hanya CSS dan tidak berulang; browser tanpa `animation-timeline` dirancang menampilkan konten langsung tanpa animasi (belum dicoba di Safari dan Firefox). Potret bergantian di About (PR #410) berjalan berulang, jadi punya tombol jeda dan tidak berjalan dengan reduced-motion. |
| Kebijakan privasi | Nomor HP sudah dihapus dari halaman kontak dan, sejak 2 Des 2026, dari PDF CV di `public/`. PDF baru sudah tayang di `rab.my.id` dan `vercel.app` (dicek 2 Des 2026; sejak PR #401 `vercel.app` hanya mengalihkan ke `rab.my.id`). Salinan lama yang sudah terunduh, tersimpan di cache pihak lain, atau ada di riwayat git tidak bisa ditarik kembali. Pemilik memutuskan (2 Des 2026) tidak menulis ulang riwayat dan tidak force-push ke repo publik: cukup PDF yang baru. Sumber CV (react-pdf) ada di luar repo ini dan tidak ikut diubah: kalau CV diterbitkan ulang dari sana tanpa menghapus nomor HP, nomor itu muncul lagi. |

---

## 7. Langkah Berikutnya

1. ✅ PDF CV sudah bersih (2 Des 2026): nomor HP, "Start Date Missing", "Issue Date Missing", dan tanda "|" yang menggantung sudah dihapus, dan alamat Vercel diganti dengan `https://rab.my.id`, semuanya di berkas di `public/`. `rab.my.id` sudah menyajikan versi terbarunya (dicek 3 Des 2026: `Content-Length` 5829), sedangkan `vercel.app` hanya mengalihkan. Sisanya: mengulang perubahan ini di sumber CV (react-pdf, di luar repo ini; lihat Fase 1).
2. Cek pratinjau tautan yang sebenarnya. Uji kirim form kontak sudah selesai: log bersih, dan email dari `contact@rab.my.id` masuk Inbox Gmail setelah domain pengirim diverifikasi di Resend (lihat Fase 6). Crawler WhatsApp/LinkedIn/Facebook/X/Slack sudah bisa membaca halaman dan gambar pratinjau, jadi tinggal tempel `https://rab.my.id` di WhatsApp dan LinkedIn Post Inspector untuk melihat tampilannya. Opsional: DMARC `p=none` untuk `rab.my.id`.
3. Ganti cover proyek konseptual dengan screenshot asli (proyek sudah di-deploy) dan tambahkan demo Hugging Face Space untuk Deteksi-Daun-kopi.
4. Uji di perangkat dan browser nyata (HP, Safari, Firefox, zoom Ctrl +/- sungguhan) dan, bila perlu, pembaca layar. Ini mencakup animasi gulir baru dan potret bergantian, yang baru dicoba di Chromium. Ukur ulang Lighthouse juga, karena angka di Fase 5 diambil sebelum detail gerak tayang.
5. Opsional: matikan JavaScript Detections di Cloudflare untuk Best Practices 100, lalu fitur tambahan (toggle ID/EN, analytics ringan, mode gelap, blog).
