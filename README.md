# Santri Finance - Aplikasi Pencatatan Keuangan Pribadi

Aplikasi mobile untuk santri/siswa sekolah dalam mencatat dan mengelola keuangan pribadi secara offline.

## Fitur Utama

- 📱 **Full Offline** - Semua data tersimpan lokal di perangkat
- 💰 **Uang Saku Bulanan** - Catat uang saku yang diterima dari orang tua per bulan
- 📈 **Pemasukan** - Catat semua pemasukan tambahan
- 📉 **Pengeluaran** - Catat semua pengeluaran harian
- 📊 **Laporan Lengkap** - Lihat ringkasan dan laporan transaksi
- 📈 **Analitik Visual** - Grafik tren 6 bulan dengan indikator naik/turun
- 🎨 **Desain Modern** - Tampilan minimalis dengan warna hijau yang nyaman

## Teknologi

- React Native (Expo)
- React Navigation
- AsyncStorage (penyimpanan lokal)
- Lucide React Native (icon)

## Cara Menjalankan

### Development Mode (Testing)

1. Install dependencies:
```bash
npm install
```

2. Jalankan aplikasi:

Untuk Android:
```bash
npm run android
```

Untuk iOS:
```bash
npm run ios
```

Untuk Web:
```bash
npm run web
```

### Production Build (APK)

Build APK untuk distribusi menggunakan EAS:

```bash
# Login ke EAS (pertama kali)
eas login

# Build APK
eas build --platform android --profile production
```

Lihat panduan lengkap di **[EAS_BUILD.md](EAS_BUILD.md)**

## Struktur Aplikasi

```
santri-finance/
├── src/
│   ├── screens/
│   │   ├── HomeScreen.js       # Halaman utama & uang saku bulanan
│   │   ├── IncomeScreen.js     # Halaman pemasukan
│   │   ├── ExpenseScreen.js    # Halaman pengeluaran
│   │   └── ReportScreen.js     # Halaman laporan
│   └── utils/
│       ├── database.js         # Fungsi database AsyncStorage
│       └── helpers.js          # Fungsi helper (format currency, date, dll)
├── App.js                      # Entry point & navigation
└── app.json                    # Konfigurasi Expo
```

## Fitur Detail

### 1. Beranda
- Tampilan saldo saat ini
- Total pemasukan dan pengeluaran
- Daftar uang saku bulanan
- Tambah uang saku bulanan baru

### 2. Pemasukan
- Tambah pemasukan baru
- Lihat daftar pemasukan
- Hapus pemasukan
- Dikelompokkan per tanggal

### 3. Pengeluaran
- Tambah pengeluaran baru (contoh: beli buku Rp 20.000)
- Lihat daftar pengeluaran
- Hapus pengeluaran
- Dikelompokkan per tanggal

### 4. Laporan
- Saldo saat ini
- Ringkasan hari ini
- Ringkasan total (uang saku, pemasukan, pengeluaran)
- 10 transaksi terakhir

## Troubleshooting

Jika mengalami masalah seperti "out of memory" atau error lainnya, silakan baca:
- **[TROUBLESHOOTING.md](TROUBLESHOOTING.md)** - Panduan lengkap mengatasi masalah

## Catatan

- Semua data tersimpan secara lokal menggunakan AsyncStorage
- Tidak memerlukan koneksi internet
- Data tidak akan hilang kecuali aplikasi di-uninstall
- Format mata uang: Rupiah (IDR)
