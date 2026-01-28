# Panduan Menggunakan Website "Richard & Aura"

Website ini telah selesai dibuat dengan nuansa romantis, hangat, dan penuh cinta sesuai permintaan.

## 📁 Struktur Folder Utama

- `src/app/page.tsx`: Halaman utama yang menyatukan semua bagian.
- `src/components/`: Berisi semua komponen (Hero, Memories, AudioPlayer, dll).
- `src/app/globals.css`: Pengaturan warna dan font.
- `public/`: Tempat menyimpan file gambar dan lagu.

## 🎨 Cara Menambahkan Aset (Penting!)

### 1. Menambahkan Lagu Favorit 🎵

File lagu belum ada di output ini karena saya tidak bisa mengirim file audio.
**Langkah-langkah:**

1. Siapkan file lagu (format `.mp3`).
2. Ubah nama file menjadi **`song.mp3`**.
3. Masukkan file tersebut ke dalam folder **`public/`** di proyek ini.
4. Audio player akan otomatis memutar lagu tersebut saat tombol Play ditekan.

### 2. Mengganti Foto Kenangan 📸

Foto-foto Anda sudah tersimpan di folder `public/images/` dan sudah ditampilkan di website.
Jika Anda ingin menggantinya dengan foto baru:

1. Siapkan foto baru.
2. Beri nama file yang sama (`kenangan1.jpg`, `kenangan2.jpg`, atau `kenangan3.jpg`).
3. Timpa (overwrite) file yang lama di folder `public/images/`.
4. Refresh halaman.

## 💖 Tips Agar Website Terasa Lebih Personal

1. **Ubah Copywriting**: Buka `src/components/LoveLetter.tsx` dan `FirstMeet.tsx`. Tulis ulang kata-katanya dengan gaya bahasa Anda sendiri yang biasa Anda ucapkan ke pasangan.
2. **Detail Kecil**: Tambahkan "inside jokes" atau tanggal-tanggal spesifik yang hanya kalian berdua yang tahu.
3. **Hidden Message**: Anda bisa menambahkan pesan tersembunyi dengan warna teks yang hampir sama dengan background, yang hanya bisa dibaca jika di-highlight (blok).

## 🚀 Cara Menjalankan Website

Buka terminal di folder proyek dan jalankan:

```bash
npm run dev
```

Buka `http://localhost:3000` di browser.
