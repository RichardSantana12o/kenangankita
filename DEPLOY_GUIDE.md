# Panduan Deploy ke GitHub Pages 🚀

Berikut adalah cara untuk mengonlinekan website ini menggunakan GitHub Pages secara gratis.

## 1. Persiapan (Sudah Dilakukan Otomatis)

Saya sudah mengatur konfigurasi Next.js (`next.config.ts`) agar siap untuk GitHub Pages:

- `output: "export"`: Mengubah website menjadi file statis (HTML/CSS/JS).
- `images.unoptimized: true`: Agar gambar bisa muncul tanpa server khusus.

## 2. Membuat Repository di GitHub

1. Buka [GitHub.com](https://github.com) dan login.
2. Klik tombol **+** di pojok kanan atas -> **New repository**.
3. Beri nama repository (misal: `kenangan-kita`).
4. Pilih **Public**.
5. Klik **Create repository**.

## 3. Mengupload Kode (Melalui Terminal)

Buka terminal di folder proyek ini, lalu jalankan perintah berikut satu per satu:

```bash
# 1. Pastikan git sudah siap (jika belum)
git init

# 2. Tambahkan semua file
git add .

# 3. Simpan perubahan
git commit -m "Siap deploy"

# 4. Hubungkan ke GitHub (GANTI LINK DENGAN LINK REPO ANDA)
# Copy link dari halaman GitHub setelah membuat repo tadi
# Link biasanya berawalan https://github.com/username/nama-repo.git
git remote add origin https://github.com/USERNAME_ANDA/NAMA_REPO.git

# 5. Upload kode
git branch -M main
git push -u origin main
```

## 4. Mengaktifkan GitHub Pages

1. Buka halaman repository Anda di GitHub.
2. Masuk ke tab **Settings**.
3. Di menu sidebar kiri, klik **Pages**.
4. Di bagian **Build and deployment**:
   - Source: Pilih **GitHub Actions**.
5. GitHub akan otomatis mendeteksi ini adalah proyek Next.js dan menyarankan workflow.
   - Klik **Configure** pada tombol "Julia" atau "Next.js" yang muncul (biasanya ada saran "By GitHub Actions").
   - Atau cara yang lebih mudah:
     - Ganti Source kembali ke **Deploy from a branch**.
     - Branch: Pilih **main**.
     - Folder: Pilih **/(root)** (atau jika Anda sudah build lokal, kita butuh langkah manual).

**CARA PALING MUDAH (Manual Upload Folder `out`):**
Jika cara di atas terlalu teknis, Anda bisa menggunakan cara manual:

1. Jalankan `npm run build` di terminal komputer Anda.
2. Folder baru bernama **`out`** akan muncul.
3. Install alat deploy github pages: `npm install -D gh-pages`.
4. Tambahkan script di `package.json`:
   ```json
   "scripts": {
     ...
     "deploy": "gh-pages -d out"
   }
   ```
5. Jalankan `npm run deploy`.

---

**Rekomendasi Saya:** Gunakan **Vercel** karena jauh lebih mudah untuk Next.js.

1. Buka [Vercel.com](https://vercel.com).
2. Login dengan GitHub.
3. Klik "Add New Project" -> Import repository GitHub yang baru saja Anda buat.
4. Klik **Deploy**. Selesai! Website langsung online.
