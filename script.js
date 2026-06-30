# 💖 I Love You — Website Romantis

Website "I Love You" yang estetik, romantis, modern, dan responsif. Dibuat murni dengan HTML, CSS, dan JavaScript (tanpa framework), siap di-deploy ke Netlify, Vercel, atau GitHub Pages.

## 📁 Struktur Folder
```
love-site/
├── index.html      -> Struktur halaman
├── style.css       -> Semua styling & animasi
├── script.js       -> Semua interaksi & efek
├── assets/
│   ├── photo1.jpg ... photo6.jpg  (ganti dengan foto kamu)
│   └── music.mp3                  (ganti dengan musik kamu)
└── README.md
```

## ✏️ Cara Mengedit

| Yang ingin diubah        | Lokasi |
|---------------------------|--------|
| Foto galeri                | `index.html` → cari komentar `>>> GANTI FOTO DI SINI <<<`, ganti `src="assets/photoX.jpg"` |
| Musik latar                | Tambahkan file `music.mp3` ke folder `assets/` |
| Nama pengirim               | `index.html` → cari `id="senderName"` |
| Tanggal pertama bertemu      | `script.js` → cari `const startDate = new Date("2023-01-01T00:00:00");` |
| Warna tema                  | `style.css` → bagian `:root { --color-pink... }` di paling atas |
| Kalimat romantis di galeri    | `index.html` → atribut `data-caption="..."` pada setiap `.polaroid` |
| Isi surat cinta              | `index.html` → bagian `<div class="letter-content">` |

## 🚀 Cara Deploy

### Netlify
1. Buka https://app.netlify.com
2. Drag & drop folder `love-site` ini ke halaman "Sites"
3. Selesai — link otomatis dibuat

### Vercel
1. Buka https://vercel.com/new
2. Upload folder ini atau hubungkan repo GitHub
3. Deploy

### GitHub Pages
1. Push folder ini ke repository GitHub
2. Masuk ke Settings → Pages
3. Pilih branch `main` dan folder root
4. Simpan, tunggu beberapa menit, link akan aktif

## 🎨 Fitur
- Loading screen dengan animasi heartbeat
- Tulisan "I LOVE YOU" dibentuk dari ratusan karakter ❤️ (pola hati matematis)
- Galeri foto polaroid interaktif dengan caption romantis
- Amplop surat cinta dengan animasi buka
- Hujan hati, bokeh, glitter, dan partikel cahaya
- Cursor hati kustom
- Confetti otomatis saat halaman dimuat
- Countdown sejak hari pertama bertemu
- Tombol "Klik Kalau Kamu Senyum" dengan heart burst
- Efek parallax saat scroll
- Tombol musik play/pause
- Sepenuhnya responsif (mobile & desktop)

Selamat berbagi kasih sayang! ❤️
