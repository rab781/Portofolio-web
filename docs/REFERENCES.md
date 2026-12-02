# Referensi Desain Portofolio (Awwwards)

> Disusun 18 Nov 2026. Tujuan: Anda mengecek satu per satu, lalu memilih **2–3** yang paling Anda suka.

## Batasan analisis (harap dibaca)
- Saya **tidak bisa melihat tampilan visual** (screenshot/animasi). Yang saya baca adalah teks halaman Awwwards: daftar elemen, palet warna, teknologi, skor juri, dan deskripsi. Untuk Tom de Koning saya membaca isi teks situsnya langsung.
- Karena itu kolom "Cocok untuk Anda" dan "Berat/ringan" adalah **penilaian saya dari data teknis**, bukan dari melihat langsung. Nilai akhir tetap di mata Anda.
- Skor Awwwards bukan ukuran cocok atau tidaknya untuk Anda. Skor SOTD biasanya 7,3–7,6 dari 10.

## Konteks Anda
Mahasiswa AI / Data Science yang mencari magang atau kerja. Situs harus cepat di HP, tahan zoom, dan isinya (proyek, CV, kontak) cepat ditemukan recruiter. Karena itu referensi yang **berat** (WebGL/3D) saya tandai sebagai *inspirasi gaya saja*, bukan untuk ditiru penuh.

---

## Ringkasan (urut dari yang paling saya rekomendasikan)

| # | Situs | Gaya singkat | Berat | Cocok untuk Anda | Cek di |
|---|---|---|---|---|---|
| 1 | **Artem Shcherban Portfolio** | Bersih, minimal, hitam-putih | Ringan | ★★★★★ | https://www.awwwards.com/sites/artem-shcherban-portfolio |
| 2 | **Brandon Yasin** | Editorial/majalah, warna berubah mengikuti jam | Sedang | ★★★★☆ | https://www.awwwards.com/sites/brandon-yasin |
| 3 | **Yannis Yannakopoulos v2** (artikel) | Mode WebGL, eksperimental, **dan mode ringan untuk HP** | Dua mode | ★★★★☆ (strateginya) | https://www.awwwards.com/portfolio-of-yannis-yannakopoulos-v2.html |
| 4 | **Creative Reference Library (CRL)** | Huruf raksasa terpotong di tepi layar, daftar berisi metrik | Sedang–berat | ★★★☆☆ (idenya) | https://www.awwwards.com/sites/creative-reference-library |
| 5 | **Tom de Koning** | Teks murni, indeks karya, info ketersediaan | Ringan | ★★★☆☆ (strukturnya) | https://tomdekoning.work |
| 6 | **Sean Currlin's Portfolio** | AI/data/product engineer, model 3D, versi "macOS" tersembunyi | Berat | ★★★☆☆ (satu bidang dengan Anda) | https://www.awwwards.com/sites/sean-currlins-portfolio |
| 7 | **G. Colombel — Portfolio 2026** | Gelap, WebGL, interaksi fluid | Berat | ★★☆☆☆ (hanya untuk inspirasi gerak) | https://www.awwwards.com/sites/g-colombel-portfolio-2026 |

Daftar penjelajahan lain (untuk mencari sendiri):
- Semua kategori Portfolio: https://www.awwwards.com/websites/portfolio/
- Penerima Developer Award: https://www.awwwards.com/websites/developer/
- Situs bergaya GSAP: https://www.awwwards.com/websites/gsap-animation/
- Situs WebGL (untuk tahu yang **dihindari** kalau ingin ringan): https://www.awwwards.com/websites/webgl/

---

## Detail per situs

### 1. Artem Shcherban Portfolio — Awwwards SOTD, skor 7,35
- **Data yang saya baca**: palet 2 warna (`#FFFFFF`, `#0F0F0F`); teknologi GSAP, Webflow, Figma; tag *Clean, Minimal, Portfolio, Content architecture*. Deskripsi: "Clear visual architecture, refined UX patterns, depth elements, focused structure".
- **Elemen yang disorot juri**: menu, daftar karya (All & Selected), halaman CV, filter, "Next work", halaman 404, kontak, blog, about, loader.
- **Kenapa cocok**: hanya 2 warna, tanpa WebGL, ada halaman **CV** sendiri. Struktur ini paling dekat dengan kebutuhan "recruiter cepat menemukan info".
- **Yang bisa Anda adaptasi**: arsitektur konten, tombol *Next project*, halaman CV, 404 yang rapi.

### 2. Brandon Yasin — Awwwards SOTD 24 Okt 2026, skor 7,31 (Developer Award 7,77)
- **Data**: palet 2 warna (`#505B44` hijau zaitun, `#2C2922`); teknologi GSAP, Nuxt.js, Sass; tag *Minimal, Typography, Portfolio, Unusual Navigation*. Ada elemen khusus *Mobile*.
- **Ide**: warna situs berubah mengikuti **jam lokal** (siang putih hangat, malam hijau gelap), jam kecil yang bisa digeser; menu berbentuk "sampul majalah"; halaman kasus dengan *colophon* kecil (klien / tahun / peran).
- **Catatan**: pembuatnya direktur kreatif brand mewah, jadi kontennya fotografi besar. Untuk Anda, gaya editorial dan 2 warnanya yang cocok, bukan fotografinya.
- **Yang bisa Anda adaptasi**: tema terang/gelap otomatis, colophon proyek (dataset / model / metrik / tahun), tipografi editorial.

### 3. Yannis Yannakopoulos v2 — artikel Awwwards (2023)
- **Ide terpenting**: situs punya **3 mode**: WebGL, eksperimental, dan **mode aksesibilitas tanpa WebGL**. Mode ringan itu dipakai otomatis saat `prefers-reduced-motion` aktif **dan di perangkat mobile**. Penulis menyebut skor performanya hampir sempurna.
- **Teknologi**: GSAP, Lenis, Curtains, Barba.
- **Kenapa relevan**: ini persis kekhawatiran Anda (berat di perangkat lemah). Strategi "satu konten, dua tingkat efek" bisa kita tiru tanpa WebGL: efek penuh di desktop, versi sederhana di HP.

### 4. Creative Reference Library — Awwwards SOTD 10 Nov 2026, skor 7,44 (Developer 7,57)
- **Data**: palet 2 warna (hitam dan putih); Webflow, GSAP, WebGL (menurut GSAP juga memakai Three.js). Berisi 20 referensi kreatif.
- **Ide**: huruf raksasa **terpotong di tepi layar** sebagai latar; loader yang sama dengan logo; daftar bisa beralih antara "roda" dan "list"; setiap item diukur dengan satuannya sendiri (misalnya `1hr 10m`, `432p`).
- **Yang bisa Anda adaptasi** (tanpa WebGL): tipografi raksasa terpotong di hero, dan **satuan khas tiap proyek** di daftar (misalnya `mAP 0.91`, `7 model`, `80:10:10`).
- **Hindari**: galeri roda WebGL (berat di HP).

### 5. Tom de Koning (tomdekoning.work) — status penghargaan belum saya verifikasi
- **Data (dari teks situs)**: menu INFO / ABOUT / WORK / CONTACT; blok fakta singkat (pengalaman, zona waktu, **ketersediaan "Taking on projects from Q4"**); daftar karya berupa teks dengan label jenis (misalnya `Identity / website`); kontak jelas di akhir.
- **Kenapa menarik**: sangat ringan dan jelas. Contoh bagus untuk **status ketersediaan** ("Open for internship") dan indeks karya berbasis teks.
- **Catatan**: dia freelance creative director; kontennya berbeda dari Anda, jadi ambil strukturnya saja.

### 6. Sean Currlin's Portfolio — nominee Awwwards (belum SOTD)
- **Data**: deskripsi "product engineering, AI, and data"; elemen *Hero 3D Model*, *Contact 3D Model*, dan **versi alternatif bergaya macOS yang tersembunyi** (easter egg).
- **Kenapa disertakan**: bidangnya sama dengan Anda. Ide easter egg bergaya terminal/desktop cocok untuk karakter AI/dev.
- **Catatan**: model 3D di hero berat untuk HP, jadi gunakan sebagai inspirasi gagasan saja. Status nominee, bukan pemenang.

### 7. G. Colombel — Portfolio 2026 — Awwwards SOTD 28 Okt 2026, skor 7,5 (Developer 7,73)
- **Data**: palet 2 warna (`#A74024`, `#000`); WebGL, Three.js, JavaScript; elemen *Preloader*, *Fluid mouse interaction*, *Project Page*, *Transition*, *Carousel*.
- **Catatan**: portofolio seorang freelance interactive developer, kuat di gerak dan WebGL. **Berat dan tidak sesuai target performa Anda**. Lihat hanya untuk gambaran "batas atas" kreativitas.

---

## Yang perlu dihindari (berdasarkan pengalaman proyek Anda sekarang)
Referensi awal Anda (mindmarket.com) berat karena gaya perusahaan besar: hero `fixed` raksasa, banyak lapisan animasi, dan efek blur. Untuk portofolio pribadi yang efisien:
- tidak ada preloader paksa,
- tidak ada WebGL atau 3D di halaman utama,
- maksimal 1–2 efek "wow" (misalnya hero dan hover indeks proyek).

## Cara mengecek tiap referensi (5 menit per situs)
1. Buka di **HP** dan **laptop**. Apakah terasa lancar? Apakah teksnya terbaca?
2. Di laptop, tekan `Ctrl` + `+` sampai 200%, lalu `Ctrl` + `-` sampai 50%. Apakah layout tetap rapi?
3. Buka halaman **proyek** dan halaman **kontak**. Apakah informasi penting cepat ditemukan?
4. Catat: *apa satu hal yang Anda suka?* dan *apa satu hal yang mengganggu?*

## Lembar penilaian (silakan isi atau kirim ke saya)

| Situs | Suka? (1–5) | Yang disukai | Yang tidak disukai |
|---|---|---|---|
| Artem Shcherban | | | |
| Brandon Yasin | | | |
| Yannis v2 (strategi 2 mode) | | | |
| Creative Reference Library | | | |
| Tom de Koning | | | |
| Sean Currlin | | | |
| G. Colombel | | | |

## Usulan arah jika Anda ingin cepat memutuskan
Kombinasi yang menurut saya paling pas untuk Anda (bisa diubah setelah Anda mengecek):
- **Struktur dan CV**: Artem Shcherban
- **Tipografi dan tema terang/gelap otomatis**: Brandon Yasin
- **Daftar proyek dengan metrik sebagai "satuan"**: Creative Reference Library
- **Status ketersediaan magang di hero**: Tom de Koning
- **Strategi efisiensi (versi ringan di HP)**: Yannis Yannakopoulos
- **Aksen unik**: motif bounding-box dari konsep di `docs/ROADMAP.md` bagian 3.2
