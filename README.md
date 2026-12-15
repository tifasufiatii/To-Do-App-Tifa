# 🎄 Daftar Tugas — Christmas To-Do List

Aplikasi daftar tugas sederhana bertema Natal yang dibuat dengan **React Native** dan **Expo**. Tugas disimpan secara lokal di perangkat menggunakan AsyncStorage, sehingga tetap tersedia setelah aplikasi ditutup dan dibuka kembali.

## 📸 Tampilan aplikasi

![Screenshot aplikasi Daftar Tugas bertema Natal](assets/Tampilan%20To%20Do%20App%20Tifa.jpeg)

## ✨ Fitur

- **Tambah tugas** dengan judul yang tidak boleh kosong.
- **Tandai selesai/belum selesai** dengan mengetuk tugas.
- **Edit judul** dengan menekan lama pada tugas. Status dan ID tugas tetap dipertahankan.
- **Hapus tugas** setelah konfirmasi.
- **Filter tugas** berdasarkan Semua, Belum Selesai, atau Selesai.
- **Hapus yang Selesai** setelah konfirmasi.
- **Hitung otomatis** jumlah tugas yang belum selesai.
- **Penyimpanan otomatis** menggunakan AsyncStorage.
- **Tema Natal** dengan warna merah, hijau, krem, dan dekorasi emoji.

## 🧰 Teknologi

- React Native 0.88
- Expo SDK 58
- AsyncStorage
- JavaScript

## 🚀 Menjalankan aplikasi

### Prasyarat

- Node.js dan npm
- Expo Go di perangkat Android/iOS, atau emulator yang sesuai

### Instalasi

1. Clone repository:

   ```bash
   git clone https://github.com/tifasufiatii/To-Do-App-Tifa.git
   cd To-Do-App-Tifa
   ```

2. Instal dependensi:

   ```bash
   npm install
   ```

3. Jalankan server Expo:

   ```bash
   npx expo start
   ```

4. Pindai QR code dengan Expo Go, atau tekan `a` untuk membuka emulator Android.

### Perintah lain

```bash
npm run android  # Jalankan pada Android
npm run ios      # Jalankan pada iOS
npm run web      # Jalankan pada browser
```

## 📱 Cara menggunakan

- Ketik tugas pada kolom input, lalu tekan **Tambah**.
- Ketuk teks tugas untuk mengganti status selesai.
- Tekan lama pada tugas untuk membuka dialog edit.
- Tekan **Hapus** untuk menghapus tugas setelah menyetujui dialog konfirmasi.
- Pilih tombol filter untuk melihat kategori tugas tanpa mengubah data.
- Tekan **Hapus yang Selesai** untuk menghapus seluruh tugas yang telah selesai setelah konfirmasi.

## 💾 Penyimpanan data

Data disimpan dalam AsyncStorage dengan kunci `daftar-tugas`. Setiap tugas menggunakan struktur berikut:

```js
{ id, judul, selesai }
```

Penyimpanan diperbarui otomatis saat tugas ditambah, diedit, dicentang, atau dihapus. Data tersimpan secara lokal pada perangkat yang menjalankan aplikasi.

## 📁 Struktur utama

```text
TodoApp/
├── App.js       # Tampilan dan logika daftar tugas
├── app.json     # Konfigurasi Expo
├── index.js     # Entry point aplikasi
├── assets/      # Ikon dan aset aplikasi
└── package.json # Dependensi dan perintah npm
```
