# Changelog

Semua perubahan penting pada project ini akan didokumentasikan di file ini.

## [1.2.0] - 2024-12-04

### ✨ Fitur Baru: Google AdMob Integration

#### Banner Ads
- Integrasi Google AdMob banner ads di semua halaman
- Banner responsif dengan ANCHORED_ADAPTIVE_BANNER
- Posisi banner di bagian bawah setiap halaman
- Tidak menghalangi konten utama aplikasi

#### AdMob Configuration
- AdMob App ID: `ca-app-pub-8641595089112741~3355851684`
- AdMob Banner Unit ID: `ca-app-pub-8641595089112741/3713453646`
- Mode testing untuk development (Test Ads)
- Mode production untuk real ads

#### Compliance
- ✅ Mengikuti kebijakan penempatan iklan AdMob
- ✅ Tidak ada klik paksa atau incentive
- ✅ Jarak yang cukup dari elemen interaktif
- ✅ Ukuran banner responsif untuk semua ukuran layar

#### Komponen Baru
- `AdBanner.js` - Komponen banner reusable
- Dokumentasi lengkap di `ADMOB_SETUP.md`

### 📱 Halaman yang Diupdate
- ✅ Beranda (HomeScreen) - Banner di bawah
- ✅ Pemasukan (IncomeScreen) - Banner di bawah
- ✅ Pengeluaran (ExpenseScreen) - Banner di bawah
- ✅ Laporan (ReportScreen) - Banner di bawah

### 🔧 Technical Updates
- Install `react-native-google-mobile-ads` package
- Update `app.json` dengan AdMob configuration
- Initialize AdMob SDK di App.js
- Update versi aplikasi ke 1.2.0

### 📚 Dokumentasi
- ADMOB_SETUP.md - Panduan lengkap setup AdMob
- Update CHANGELOG.md dengan fitur AdMob

---

## [1.1.0] - 2024-12-04

### ✨ Fitur Baru: Analitik

#### Grafik Tren 6 Bulan
- Grafik batang untuk pemasukan 6 bulan terakhir
- Grafik batang untuk pengeluaran 6 bulan terakhir
- Visual yang mudah dipahami dengan warna hijau dan merah

#### Trend Indicator
- Indikator naik/turun dengan panah
- Persentase perubahan vs bulan sebelumnya
- Warna hijau untuk tren positif
- Warna merah untuk tren negatif
- Smart indicator: hijau saat pemasukan naik atau pengeluaran turun

#### Helper Functions
- `groupByMonth()`: Group transaksi per bulan
- `getLast6Months()`: Ambil data 6 bulan terakhir
- `calculateMonthlyTotals()`: Hitung total per bulan
- `calculateTrend()`: Hitung persentase perubahan
- `getMonthName()`: Format nama bulan Indonesia

### 📊 Peningkatan UI
- Layout analitik yang rapi dan konsisten
- Grafik batang responsif
- Label bulan dalam bahasa Indonesia
- Animasi smooth (native)

---

## [1.0.0] - 2024-12-04

### 🚀 EAS Build Setup
- Inisiasi EAS (Expo Application Service)
- Konfigurasi build profiles (development, preview, production)
- Setup untuk build APK Android
- Project ID: f222030d-a97c-422b-a1f3-f87208cd2953
- Dokumentasi lengkap di EAS_BUILD.md

### ✨ Fitur Awal

#### Halaman Beranda
- Tampilan saldo saat ini dengan kartu hijau
- Ringkasan total pemasukan dan pengeluaran
- Daftar uang saku bulanan
- Form tambah uang saku bulanan baru
- Input: Jumlah, Bulan, Tahun

#### Halaman Pemasukan
- Tampilan total pemasukan
- Daftar pemasukan dikelompokkan per tanggal
- Floating Action Button untuk tambah pemasukan
- Form tambah pemasukan (jumlah & keterangan)
- Fungsi hapus pemasukan dengan konfirmasi
- Format currency Rupiah

#### Halaman Pengeluaran
- Tampilan total pengeluaran dengan kartu merah
- Daftar pengeluaran dikelompokkan per tanggal
- Floating Action Button untuk tambah pengeluaran
- Form tambah pengeluaran (jumlah & keterangan)
- Fungsi hapus pengeluaran dengan konfirmasi
- Format currency Rupiah

#### Halaman Laporan
- Kartu saldo saat ini
- Ringkasan transaksi hari ini (pemasukan & pengeluaran)
- Ringkasan total (uang saku, pemasukan, pengeluaran)
- 10 transaksi terakhir dengan icon dan warna berbeda
- Indikator + untuk pemasukan, - untuk pengeluaran

### 🎨 Desain
- Tema warna hijau (#059669) sebagai primary color
- Desain minimalis dan modern
- Layout responsive untuk mobile
- Padding dan margin konsisten
- Border radius 12-16px untuk kartu
- Icon dari Lucide React Native
- Bottom Tab Navigation dengan 4 tab

### 💾 Database
- AsyncStorage untuk penyimpanan offline
- 3 collection: Monthly Allowance, Income, Expense
- CRUD operations lengkap
- Auto-generate ID dengan timestamp
- Data persisten (tidak hilang saat restart)

### 🔧 Utilities
- Format currency ke Rupiah (Rp 1.000.000)
- Format date Indonesia (15 Jan 2026)
- Format datetime lengkap
- Group data by date
- Check if date is today

### 📱 Navigation
- Bottom Tab Navigator
- 4 screens: Beranda, Pemasukan, Pengeluaran, Laporan
- Icon dan label yang jelas
- Active/inactive state dengan warna berbeda
- Header dengan background hijau

### ✅ Validasi
- Input tidak boleh kosong
- Validasi tipe data (number untuk amount)
- Alert untuk success/error feedback
- Konfirmasi sebelum hapus data

### 📚 Dokumentasi
- README.md - Dokumentasi utama
- CARA_INSTALL.md - Panduan instalasi
- PANDUAN.md - Panduan penggunaan
- FITUR.md - Daftar fitur lengkap
- STRUKTUR_PROJECT.md - Struktur project
- CHANGELOG.md - File ini

### 🚀 Technical Stack
- React Native 0.81.5
- Expo SDK 54
- React Navigation 7
- AsyncStorage 2.2.0
- Lucide React Native 0.555.0

---

## Rencana Update Berikutnya

### [1.3.0] - Coming Soon
- [ ] Export data ke Excel/CSV
- [ ] Backup & restore data
- [ ] Kategori pengeluaran
- [ ] Filter transaksi by date range
- [ ] Search functionality
- [ ] Dark mode
- [ ] Perbandingan antar bulan (side by side)
- [ ] Interstitial ads (optional)

### [1.3.0] - Future
- [ ] Grafik/chart untuk visualisasi
- [ ] Budget planning
- [ ] Reminder untuk catat pengeluaran
- [ ] Multi-currency support
- [ ] Password protection

### [2.0.0] - Long Term
- [ ] Cloud sync (optional)
- [ ] Multi-user support
- [ ] Sharing laporan
- [ ] AI insights untuk spending pattern
- [ ] Widget untuk home screen

---

## Format Changelog

Format ini mengikuti [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
dan project ini menggunakan [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

### Tipe Perubahan
- **Added** untuk fitur baru
- **Changed** untuk perubahan pada fitur yang sudah ada
- **Deprecated** untuk fitur yang akan dihapus
- **Removed** untuk fitur yang sudah dihapus
- **Fixed** untuk bug fixes
- **Security** untuk vulnerability fixes
