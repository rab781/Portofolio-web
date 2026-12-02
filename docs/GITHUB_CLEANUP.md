# Membersihkan PR Otomatis di GitHub

## Apa yang sebenarnya terjadi (sudah diverifikasi)
Saya membuka daftar PR terbuka `rab781/RabTradebot` lewat API GitHub. PR yang tampil dibuat otomatis oleh **Jules** (agen kode Google), contoh isi PR: `PR created automatically by Jules for task ... started by @rab781`. Judulnya berpola tetap: `⚡ Bolt: ...`, `🛡️ Sentinel: ...`, `🎨 Palette: ...`. Pola ini menunjukkan tugas terjadwal yang membuat PR baru berulang kali. Angka `open_issues_count` di GitHub menghitung **issue dan PR sekaligus**.

| Repo | Terbuka (issue + PR) |
|---|---|
| trip-planner | 325 |
| Portofolio-web | 314 |
| RabTradebot | 290 |
| Auto-Clip | 260 |
| Presentation-Tools | 236 |
| rab781 (profil) | 22 |
| BakoBot | 19 |

> Mengapa dibersihkan: tidak ada yang bisa "mematikan" angka itu selain menutup PR-nya. Recruiter yang membuka repo akan melihat ratusan PR yang belum di-merge.

## Urutan yang benar (jangan dibalik)
1. **Hentikan sumbernya dulu**, kalau tidak PR baru akan muncul lagi.
2. Pilah PR yang bernilai.
3. Tutup sisanya secara massal.
4. Hapus branch sisa.

### 1. Hentikan Jules
- Buka https://jules.google.com dan **hapus/nonaktifkan tugas terjadwal** (nama seperti Bolt, Sentinel, Palette).
- Di GitHub: *Settings → Applications → Installed GitHub Apps* (atau *Authorized apps*), cabut akses atau batasi **repo mana saja** yang boleh diakses Jules.
- Nama menu bisa berbeda dari tulisan saya karena saya tidak bisa melihat akun Anda.

### 2. Pilah dulu, jangan langsung tutup semua
Ada PR yang mungkin bernilai. Contoh di RabTradebot: **#356, #361, #362** semuanya memperbaiki hal yang sama, yaitu *authorization bypass* pada aksi sensitif (`livetrade`, `cancelorder`) dan endpoint strategi, dengan memakai `ADMIN_CHAT_ID`. Itu terlihat seperti perbaikan keamanan yang penting untuk bot yang bisa trading live.
- Saya **belum memeriksa** apakah branch `main` sudah memuat perbaikan itu.
- Saran: tinjau satu PR (#362 atau #361), uji, merge. Tutup duplikatnya.
- Jangan merge massal PR otomatis tanpa dibaca. Banyak yang bersifat "optimasi mikro" dan bisa mengubah perilaku.

### 3. Tutup massal dengan GitHub CLI
`gh` belum terpasang di komputer ini. Pasang dan login:

```powershell
winget install --id GitHub.cli
gh auth login
```

Lihat daftar judul dulu (hanya baca):

```powershell
gh pr list -R rab781/RabTradebot --state open --limit 1000 --json number,title --jq ".[] | \"\(.number)  \(.title)\""
```

Tutup semua PR terbuka satu repo (PowerShell). Sengaja **tanpa** `--delete-branch` dulu supaya masih bisa dibuka lagi:

```powershell
$repo = "rab781/RabTradebot"
gh pr list -R $repo --state open --limit 1000 --json number --jq ".[].number" | ForEach-Object {
  gh pr close $_ -R $repo --comment "Closing automated PR during repository cleanup."
  Start-Sleep -Milliseconds 800
}
```

Jeda 0,8 detik mengurangi risiko terkena batas laju GitHub (rate limit) saat menutup ratusan PR. Jika terkena, tunggu beberapa menit lalu jalankan ulang; PR yang sudah tertutup tidak ikut diproses.

Ulangi untuk: `rab781/trip-planner`, `rab781/Portofolio-web`, `rab781/Auto-Clip`, `rab781/Presentation-Tools`, `rab781/BakoBot`, `rab781/rab781`.

Jika yang tersisa adalah **issue** (bukan PR):

```powershell
gh issue list -R $repo --state open --limit 1000 --json number --jq ".[].number" | ForEach-Object { gh issue close $_ -R $repo }
```

### 4. Hapus branch sisa (opsional, tidak bisa dibatalkan dengan mudah)
Setiap PR otomatis meninggalkan branch (`jules-...`, `bolt-...`, `sentinel-...`). Setelah yakin tidak ada yang perlu dipertahankan:

```powershell
git fetch --prune
git branch -r | Select-String "origin/(jules|bolt|sentinel|palette)" | ForEach-Object { ($_ -replace "\s*origin/","") } | ForEach-Object { git push origin --delete $_ }
```

Atau di GitHub: *Branches* → hapus yang berstatus "closed". Pastikan pola nama di atas benar-benar hanya mengenai branch otomatis.

## Pencegahan
- Setelah Jules dihentikan, hapus folder `.jules/`, `.Jules/`, `.agents/` dari repo yang akan dipamerkan.
- Aktifkan *branch protection* di `main` agar tidak ada merge tanpa review.

## Mau saya yang menjalankan?
Saya bisa menjalankan langkah 3 untuk Anda **setelah** Anda menginstal `gh` dan login (`gh auth login`), dan setelah Anda memberi tahu PR mana yang harus dipertahankan. Menutup PR bisa dibatalkan (dibuka kembali), tetapi menghapus branch lebih sulit. Karena itu saya tidak akan menjalankannya tanpa persetujuan eksplisit.
