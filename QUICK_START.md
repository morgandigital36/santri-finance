# 🚀 Quick Start Guide

Panduan cepat untuk menjalankan aplikasi Santri Finance dalam 5 menit!

## ⚡ Langkah Cepat

### 1. Install Dependencies (2 menit)
```bash
cd santri-finance
npm install
```

### 2. Jalankan Aplikasi (1 menit)
```bash
npm start
```

### 3. Test di HP (2 menit)
1. Install **Expo Go** di HP Android/iOS
2. Scan QR code yang muncul di terminal
3. Aplikasi akan terbuka di HP Anda!

## 📱 Cara Pakai Aplikasi

### Tambah Uang Saku Bulanan
1. Buka tab **Beranda**
2. Tekan tombol **+** di bagian "Uang Saku Bulanan"
3. Isi: Jumlah (2000000), Bulan (Januari), Tahun (2026)
4. Tekan **Simpan**

### Catat Pengeluaran
1. Buka tab **Pengeluaran**
2. Tekan tombol **+** (floating button kanan bawah)
3. Isi: Jumlah (20000), Keterangan (Beli buku)
4. Tekan **Simpan**

### Catat Pemasukan
1. Buka tab **Pemasukan**
2. Tekan tombol **+** (floating button kanan bawah)
3. Isi: Jumlah (50000), Keterangan (Uang dari orang tua)
4. Tekan **Simpan**

### Lihat Laporan
1. Buka tab **Laporan**
2. Lihat saldo, ringkasan hari ini, dan transaksi terakhir

## 🎯 Fitur Utama

✅ **Full Offline** - Tidak perlu internet
✅ **Uang Saku Bulanan** - Catat uang saku per bulan
✅ **Pemasukan** - Catat semua pemasukan
✅ **Pengeluaran** - Catat semua pengeluaran
✅ **Laporan Lengkap** - Lihat ringkasan keuangan
✅ **Analitik Visual** - Grafik tren 6 bulan terakhir
✅ **Desain Modern** - Minimalis dengan warna hijau

## 📚 Dokumentasi Lengkap

- **README.md** - Overview aplikasi
- **CARA_INSTALL.md** - Panduan instalasi detail
- **PANDUAN.md** - Panduan penggunaan lengkap
- **FITUR.md** - Daftar semua fitur
- **STRUKTUR_PROJECT.md** - Struktur code

## 🆘 Troubleshooting Cepat

**Masalah: Out of Memory Error**
```bash
# Sudah dikonfigurasi otomatis, cukup jalankan:
npm start
```

**Masalah: npm install gagal**
```bash
# Hapus node_modules dan install ulang
rmdir /s /q node_modules
del package-lock.json
npm install
```

**Masalah: Expo tidak bisa connect**
```bash
# Gunakan tunnel mode
npx expo start --tunnel
```

**Masalah: Cache error**
```bash
# Clear cache
npm run clear
```

**Untuk troubleshooting lengkap, baca: [TROUBLESHOOTING.md](TROUBLESHOOTING.md)**

## 💡 Tips

1. **Catat Segera** - Jangan tunda mencatat transaksi
2. **Cek Rutin** - Lihat laporan setiap hari
3. **Backup** - Jangan uninstall aplikasi agar data tidak hilang
4. **Keterangan Jelas** - Gunakan deskripsi yang mudah diingat

## 🎨 Screenshot Preview

### Beranda
- Saldo saat ini dalam kartu hijau
- Total pemasukan & pengeluaran
- Daftar uang saku bulanan

### Pemasukan
- Total pemasukan
- Daftar pemasukan per tanggal
- Warna hijau untuk indikasi positif

### Pengeluaran
- Total pengeluaran
- Daftar pengeluaran per tanggal
- Warna merah untuk indikasi pengeluaran

### Lihat Laporan & Analitik
1. Buka tab **Laporan**
2. Lihat grafik analitik 6 bulan terakhir
3. Cek tren naik/turun pemasukan dan pengeluaran
4. Lihat saldo, ringkasan hari ini, dan transaksi terakhir

## 🔥 Mulai Sekarang!

### Testing di HP (Development)
```bash
cd santri-finance
npm install
npm start
```

Scan QR code dan mulai kelola keuangan Anda! 💰

### Build APK (Production)
```bash
# Login ke EAS
eas login

# Build APK
eas build --platform android --profile production
```

Download APK dan install di HP! 📱

---

**Butuh bantuan?** 
- Testing: Baca **README.md** atau **PANDUAN.md**
- Build APK: Baca **[EAS_BUILD.md](EAS_BUILD.md)**
