# Deploy ke Server Sendiri

> Disiapkan 2 Des 2026. Build image sudah dicoba di mesin lokal pada hari yang sama dengan alamat situs contoh: build berhasil (±295 MB), halaman baru tampil, proses berjalan sebagai pengguna non-root, dan healthcheck `healthy`. Pada hari yang sama langkah 4 dan 5 dijalankan dengan `.env` asli dan situs tayang lewat Cloudflare Tunnel di `https://rab.my.id` (container `healthy`, form kontak membalas sukses). Pesan uji dari `onboarding@resend.dev` masuk folder spam di Gmail, tetapi setelah domain pengirim diverifikasi di Resend dan `RESEND_FROM_EMAIL` diganti ke `contact@rab.my.id`, pesan uji masuk Inbox (lihat bagian 3 dan 9). **Belum dikonfirmasi:** tampilan pratinjau tautan di WhatsApp atau LinkedIn.

## 1. Gambaran

```
pengunjung → Cloudflare → cloudflared (di server) → 127.0.0.1:3000 → container web-portofolio
```

- Container memakai server Next.js mode standalone dan hanya membuka port 3000 di localhost. Internet hanya lewat tunnel.
- Alamat lama di Vercel (`mohammad-raihan-rabbani.vercel.app`) masih di-deploy otomatis dari `master`, tetapi `next.config.ts` mengalihkannya permanen (308) ke domain sendiri. Aturan itu hanya cocok dengan host Vercel tersebut, jadi tidak berlaku di domain sendiri, di localhost, maupun di preview Vercel lain.
- Tidak ada database. Satu-satunya data yang disimpan adalah cache gambar (volume `next-cache`).
- Form kontak mengirim email lewat Resend, jadi container perlu akses internet keluar.
- Tiga font (Bricolage Grotesque, Inter, JetBrains Mono) diunduh dari Google Fonts **saat build**, lalu disajikan dari server sendiri. Pengunjung tidak menghubungi Google, tetapi mesin yang menjalankan `docker compose build` harus bisa membuka `fonts.googleapis.com`.

## 2. Prasyarat

- Docker Desktop (atau Docker Engine) dengan Compose v2, dalam keadaan menyala.
- Tunnel Cloudflare yang mengarahkan hostname publik ke `http://localhost:3000`.
- Akun Resend dan API key dari [resend.com/api-keys](https://resend.com/api-keys).

## 3. Isi file `.env`

Salin `.env.example` ke `.env` (file ini tidak ikut git), lalu isi:

```powershell
Copy-Item .env.example .env
```

| Variabel | Dibaca | Isi |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | saat **build** | Domain publik, diawali `https://`, tanpa garis miring di akhir. Jika diganti, build ulang image. |
| `RESEND_API_KEY` | saat jalan | API key Resend. |
| `RESEND_FROM_EMAIL` | saat jalan | Pengirim. `onboarding@resend.dev` hanya bisa mengirim ke email pemilik akun Resend, dan pesannya masuk folder spam saat diuji di Gmail (2 Des 2026). Untuk pemakaian nyata verifikasi domain sendiri di Resend, lalu isi dengan alamat di domain itu, misalnya `Portfolio Contact <contact@rab.my.id>`: pesan uji dari alamat ini masuk Inbox Gmail (2 Des 2026). Setelah diubah, jalankan `docker compose up -d --force-recreate`. |
| `CONTACT_TO_EMAIL` | saat jalan | Kotak masuk yang menerima pesan. |

Tanpa `RESEND_API_KEY` situs tetap jalan, tetapi form kontak membalas 503 ("Email service is not configured yet").

## 4. Build dan jalankan

```powershell
docker compose build
docker compose up -d
docker compose ps
```

Setelah sekitar 30 detik, `docker compose ps` harus menampilkan status `healthy`.

## 5. Verifikasi

Ganti `domain-anda` dengan domain publik.

- [ ] `curl.exe -I http://127.0.0.1:3000/` membalas `200`. (Di PowerShell tulis `curl.exe`; `curl` saja adalah alias `Invoke-WebRequest` dan tidak mengenal opsi ini.)
- [ ] `curl.exe -s https://domain-anda/robots.txt` memuat `Sitemap: https://domain-anda/sitemap.xml`. Jika menunjuk domain lain, `NEXT_PUBLIC_SITE_URL` salah atau image belum di-build ulang.
- [ ] Halaman utama, satu halaman proyek, dan PDF CV terbuka dari domain publik.
- [ ] PDF CV yang tayang sama dengan yang ada di `public/`: `Content-Length` dari `curl.exe -sI "https://domain-anda/CV%20-%20Mohammad%20Raihan%20Rabbani.pdf"` harus sama dengan `(Get-Item "public/CV - Mohammad Raihan Rabbani.pdf").Length`. Berkas di `public/` ikut tertanam di image, jadi mengganti PDF-nya butuh `docker compose up -d --build`.
- [ ] Satu pesan dari form kontak berhasil terkirim dan masuk ke inbox `CONTACT_TO_EMAIL` (cek juga bahwa bukan di folder spam).
- [ ] Tempel domain di WhatsApp atau LinkedIn dan cek gambar pratinjaunya (cache pratinjau bisa lama).
- [ ] `docker compose logs --tail 50` tidak memuat error yang berulang.

## 6. Update dan rollback

Update:

```powershell
docker tag portofolio-web:latest portofolio-web:sebelumnya
git pull
docker compose build
docker compose up -d
```

Rollback ke versi sebelumnya:

```powershell
docker tag portofolio-web:sebelumnya portofolio-web:latest
docker compose up -d --no-build
```

## 7. Isi `docker-compose.yml`

File ini tidak ikut git (lihat `.gitignore`), jadi isinya dicatat di sini:

```yaml
services:
  portofolio:
    build:
      context: .
      args:
        # Dibaca saat build (metadata, sitemap, robots). Isi di file .env lalu build ulang bila berubah.
        NEXT_PUBLIC_SITE_URL: ${NEXT_PUBLIC_SITE_URL:?Isi NEXT_PUBLIC_SITE_URL di file .env}
    image: portofolio-web:latest
    container_name: web-portofolio
    restart: unless-stopped  # Otomatis menyala lagi jika crash atau saat Docker Desktop boot
    init: true
    env_file: .env           # RESEND_API_KEY dkk. Hanya dibaca saat jalan, tidak masuk ke image
    ports:
      - "127.0.0.1:3000:3000"  # Hanya terbuka untuk localhost (cloudflared), bukan Wi-Fi lokal
    volumes:
      - next-cache:/app/.next/cache  # Cache gambar hasil optimasi bertahan saat container dibuat ulang
    security_opt:
      - no-new-privileges:true
    cap_drop:
      - ALL
    logging:
      driver: json-file
      options:
        max-size: "10m"      # Cegah log memenuhi disk
        max-file: "3"
    deploy:
      resources:
        limits:
          memory: 512M         # Batasi agar RAM tidak bocor

volumes:
  next-cache:
```

## 8. Catatan keamanan

- Biarkan port terikat ke `127.0.0.1`. Jangan diubah menjadi `0.0.0.0` tanpa pengaman lain.
- Batas form kontak (5 pesan per 15 menit per IP) memakai header `CF-Connecting-IP` dari Cloudflare. Jika situs dibuka tanpa Cloudflare, header itu bisa dipalsukan pengunjung dan batasnya mudah dilewati.
- Batas tersimpan di memori, jadi hilang saat container dimulai ulang.
- Jangan commit `.env`. `.dockerignore` juga mencegahnya masuk ke image.
- Container berjalan sebagai pengguna non-root tanpa capability tambahan.

## 9. Masalah umum

| Gejala | Penyebab | Perbaikan |
|---|---|---|
| Build berhenti dengan "Isi NEXT_PUBLIC_SITE_URL di file .env" | `.env` belum ada atau variabelnya kosong | Isi `.env` |
| Error "env file ... .env not found" | `.env` belum dibuat | `Copy-Item .env.example .env` |
| Build gagal di tahap font (error dari `next/font/google`) | Unduhan font dari Google Fonts terputus atau diblokir saat build. Pernah terjadi sekali saat build lokal dan berhasil pada percobaan kedua | Ulangi `docker compose build`. Jika terus gagal, cek koneksi atau DNS mesin build |
| Form kontak membalas 503 | `RESEND_API_KEY` kosong | Isi di `.env`, lalu `docker compose up -d` (tanpa build ulang) |
| Form kontak membalas 502 | Resend menolak: key salah, pengirim belum terverifikasi, atau kuota habis | `docker compose logs` memuat jawaban Resend |
| Email dari form masuk folder spam | Pengirim `onboarding@resend.dev` adalah domain uji bersama milik Resend, dan domain sendiri belum punya SPF, DKIM, dan DMARC | Verifikasi domain di Resend dan tambahkan record yang diminta di DNS (di Cloudflare, mode DNS only). Isi `RESEND_FROM_EMAIL=Portfolio Contact <contact@domain-anda>`, lalu `docker compose up -d --force-recreate` (tanpa build ulang). Di `rab.my.id` langkah ini sudah cukup: pesan uji masuk Inbox Gmail (2 Des 2026) walau belum ada DMARC. Disarankan menambahkan TXT `_dmarc` berisi `v=DMARC1; p=none;` (hanya memantau). Jika pesan masih masuk spam, buat filter Gmail untuk pengirim itu dengan subjek `[Portfolio]` dan opsi "Jangan pernah mengirimnya ke Spam" |
| Sitemap atau robots menunjuk domain lama | `NEXT_PUBLIC_SITE_URL` diganti tanpa build ulang | `docker compose build`, lalu `up -d` |
| Situs masih tampil versi lama setelah kode diperbarui | `docker compose up -d` tanpa `--build` memakai ulang image lama. Bisa juga cache browser atau Cloudflare | `docker compose up -d --build`, lalu Ctrl+F5. Jika domain publik masih lama, kosongkan cache di Cloudflare. Cek versi yang jalan dengan `curl.exe -s http://127.0.0.1:3000/`. Berkas di `public/` (misalnya PDF CV) juga tertanam di image, jadi menggantinya butuh `--build` |
| Container `unhealthy` | Server gagal berjalan | `docker compose logs` |
| Gambar lambat pada kunjungan pertama | Cache gambar masih kosong | Normal, terisi setelah dikunjungi |
