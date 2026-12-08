# Kedai Kopi Senja — Menu Sesuai Cuaca

Web app statis yang menampilkan **3 rekomendasi menu** (1 kopi, 1 non-kopi, 1 makanan)
berdasarkan cuaca saat ini. Menu di dalamnya **dummy**.

Tampilannya whimsical, bergaya ilustrasi anime yang lembut. Latar halaman berganti
mengikuti cuaca, lengkap dengan animasi:

| Cuaca | Latar |
| --- | --- |
| Panas Terik | Padang pasir luas, matahari besar yang menyilaukan |
| Cerah | Padang rumput tertiup angin, satu pohon besar penuh bunga putih |
| Berawan | Siluet gedung tinggi di bawah awan kelabu |
| Hujan | Gerimis di taman, ada ayunan yang bergoyang |
| Badai Petir | Petir menyambar di ujung jalan panjang |
| Sejuk | Jalan setapak di bawah pepohonan rindang menuju bukit |

Semua ilustrasi (latar dan 20 gambar menu) digambar sebagai SVG di dalam kode, tanpa file gambar.
Font: Fredoka (teks) dan Caveat Brush (judul), disimpan di folder `fonts/` (lisensi SIL Open Font License).
Animasi otomatis berhenti kalau perangkat memakai pengaturan "kurangi gerakan".

## Cara menjalankan

Tidak perlu install apa pun. Cukup buka `index.html` di browser.

Kalau browser memblokir lokasi saat dibuka langsung dari file, jalankan server lokal:

```bash
python3 -m http.server 8000
```

lalu buka http://localhost:8000.

## Cara kerja

1. Browser minta izin lokasi. Kalau ditolak, dipakai lokasi default (Jakarta).
2. Cuaca saat ini diambil dari [Open-Meteo](https://open-meteo.com/) (gratis, tanpa API key).
3. Kode cuaca + suhu diubah jadi 6 kategori: Panas Terik, Cerah, Berawan, Hujan, Badai Petir, Sejuk.
4. Tiap menu punya skor kecocokan 1–3 per kategori cuaca. Dipilih menu skor tertinggi
   per kelompok (kopi, non-kopi, makanan). Kalau skornya sama, diundi dengan seed harian,
   jadi rekomendasi bisa bergilir tiap hari.
5. Tombol "Coba cuaca lain" untuk simulasi manual (juga jadi cadangan kalau internet mati).

## Struktur

| File | Isi |
| --- | --- |
| `index.html` | Halaman utama |
| `css/style.css` | Tampilan & semua animasi |
| `js/scenes.js` | Ilustrasi latar untuk 6 cuaca |
| `js/menu-art.js` | Ilustrasi kartun untuk tiap menu |
| `fonts/` | File font |
| `js/menu-data.js` | **Data menu dummy**, ganti di sini kalau sudah ada menu asli |
| `js/recommend.js` | Logika klasifikasi cuaca & pemilihan rekomendasi |
| `js/app.js` | Ambil lokasi/cuaca dan render UI |
| `tests/` | Tes logika rekomendasi & kelengkapan ilustrasi |

## Mengganti menu

Edit `js/menu-data.js`. Setiap item punya field `cocok`, misalnya
`{ hujan: 3, sejuk: 2 }` artinya sangat cocok saat hujan dan cukup cocok saat sejuk.
Kategori cuaca yang tidak disebut dianggap tidak cocok.

Menu baru tanpa ilustrasi tetap tampil dengan gambar cangkir standar. Untuk gambar khusus,
tambahkan fungsi dengan `id` yang sama di objek `GAMBAR` pada `js/menu-art.js`.

## Tes

Butuh Node.js 18+:

```bash
npm test
```
