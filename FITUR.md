# Daftar Fitur Aplikasi Santri Finance

## 🎯 Fitur Utama

### 1. Halaman Beranda (Home)
- **Tampilan Saldo Real-time**
  - Menampilkan saldo saat ini dengan format Rupiah
  - Kartu hijau yang eye-catching
  - Icon wallet untuk visual yang jelas

- **Ringkasan Keuangan**
  - Total pemasukan
  - Total pengeluaran
  - Ditampilkan dalam satu kartu yang mudah dibaca

- **Manajemen Uang Saku Bulanan**
  - Tambah uang saku bulanan baru
  - Input: Jumlah, Bulan, Tahun
  - Contoh: Januari 2026 - Rp 2.000.000
  - Daftar riwayat uang saku yang pernah diterima
  - Diurutkan dari yang terbaru

### 2. Halaman Pemasukan (Income)
- **Tambah Pemasukan**
  - Floating Action Button (FAB) untuk akses cepat
  - Input jumlah dalam Rupiah
  - Input keterangan/deskripsi
  - Otomatis mencatat tanggal dan waktu

- **Daftar Pemasukan**
  - Dikelompokkan berdasarkan tanggal
  - Menampilkan keterangan dan jumlah
  - Warna hijau untuk indikasi positif
  - Scroll untuk melihat riwayat lengkap

- **Hapus Pemasukan**
  - Icon tempat sampah di setiap item
  - Konfirmasi sebelum menghapus
  - Saldo otomatis terupdate

- **Total Pemasukan**
  - Kartu summary di bagian atas
  - Menampilkan total semua pemasukan

### 3. Halaman Pengeluaran (Expense)
- **Tambah Pengeluaran**
  - Floating Action Button (FAB) untuk akses cepat
  - Input jumlah dalam Rupiah
  - Input keterangan (contoh: Beli buku Rp 20.000)
  - Otomatis mencatat tanggal dan waktu

- **Daftar Pengeluaran**
  - Dikelompokkan berdasarkan tanggal
  - Menampilkan keterangan dan jumlah
  - Warna merah untuk indikasi pengeluaran
  - Scroll untuk melihat riwayat lengkap

- **Hapus Pengeluaran**
  - Icon tempat sampah di setiap item
  - Konfirmasi sebelum menghapus
  - Saldo otomatis terupdate

- **Total Pengeluaran**
  - Kartu summary di bagian atas (warna merah)
  - Menampilkan total semua pengeluaran

### 4. Halaman Laporan (Report)
- **Saldo Saat Ini**
  - Kartu hijau di bagian atas
  - Menampilkan saldo terkini
  - Formula: Uang Saku + Pemasukan - Pengeluaran

- **Analitik 6 Bulan Terakhir** ⭐ NEW!
  - Grafik batang pemasukan 6 bulan terakhir
  - Grafik batang pengeluaran 6 bulan terakhir
  - Indikator tren naik/turun (persentase)
  - Perbandingan dengan bulan sebelumnya
  - Visual yang mudah dipahami

- **Trend Indicator** ⭐ NEW!
  - Panah naik/turun untuk indikasi tren
  - Persentase perubahan vs bulan lalu
  - Warna hijau untuk tren positif (pemasukan naik/pengeluaran turun)
  - Warna merah untuk tren negatif (pemasukan turun/pengeluaran naik)

- **Ringkasan Hari Ini**
  - Total pemasukan hari ini
  - Total pengeluaran hari ini
  - Dalam satu kartu yang mudah dibaca

- **Ringkasan Total**
  - Total uang saku yang diterima
  - Total pemasukan keseluruhan
  - Total pengeluaran keseluruhan
  - Ditampilkan dalam grid 3 kartu

- **Transaksi Terakhir**
  - 10 transaksi terbaru (pemasukan & pengeluaran)
  - Icon berbeda untuk pemasukan (hijau) dan pengeluaran (merah)
  - Menampilkan deskripsi, tanggal, dan jumlah
  - Tanda + untuk pemasukan, - untuk pengeluaran

## 🎨 Desain & UI/UX

### Warna
- **Primary**: Hijau (#059669) - untuk header, button, pemasukan
- **Danger**: Merah (#DC2626) - untuk pengeluaran
- **Background**: Abu-abu terang (#F3F4F6)
- **Card**: Putih (#FFFFFF)
- **Text**: Abu-abu gelap (#1F2937)

### Icon
- Menggunakan **Lucide React Native**
- Icon yang digunakan:
  - Home: Icon rumah
  - TrendingUp: Pemasukan
  - TrendingDown: Pengeluaran
  - BarChart3: Laporan
  - Wallet: Dompet/saldo
  - Calendar: Tanggal
  - Plus: Tambah data
  - Trash2: Hapus data

### Layout
- **Responsive**: Pas untuk semua ukuran mobile
- **Padding & Margin**: Konsisten (16px untuk spacing utama)
- **Border Radius**: 12-16px untuk kartu
- **Typography**: 
  - Title: 18-20px, bold
  - Amount: 32px, bold (untuk saldo)
  - Body: 14-16px
  - Caption: 12px

### Komponen
- **Bottom Tab Navigation**: 4 tab utama
- **Modal**: Untuk form input
- **Card**: Untuk menampilkan data
- **Floating Action Button**: Untuk aksi cepat
- **Alert**: Untuk konfirmasi dan notifikasi

## 💾 Penyimpanan Data

### AsyncStorage (Offline)
- Semua data tersimpan lokal di perangkat
- Tidak memerlukan internet
- Data persisten (tidak hilang saat restart)
- 3 collection utama:
  1. Monthly Allowance (Uang Saku Bulanan)
  2. Income (Pemasukan)
  3. Expense (Pengeluaran)

### Struktur Data

**Monthly Allowance:**
```json
{
  "id": "timestamp",
  "amount": 2000000,
  "month": "Januari",
  "year": "2026",
  "createdAt": "2026-01-01T00:00:00.000Z"
}
```

**Income:**
```json
{
  "id": "timestamp",
  "amount": 50000,
  "description": "Uang dari orang tua",
  "date": "2026-01-15T10:30:00.000Z",
  "createdAt": "2026-01-15T10:30:00.000Z"
}
```

**Expense:**
```json
{
  "id": "timestamp",
  "amount": 20000,
  "description": "Beli buku",
  "date": "2026-01-15T14:20:00.000Z",
  "createdAt": "2026-01-15T14:20:00.000Z"
}
```

## 🔧 Fitur Teknis

### Format
- **Currency**: Format Rupiah (Rp 1.000.000)
- **Date**: Format Indonesia (15 Jan 2026)
- **DateTime**: Format lengkap (15 Jan 2026, 14:20)

### Validasi
- Input tidak boleh kosong
- Jumlah harus berupa angka
- Konfirmasi sebelum menghapus data

### Performance
- Lazy loading untuk daftar panjang
- Efficient re-rendering dengan React hooks
- Smooth animations dan transitions

### User Experience
- Loading state saat inisialisasi
- Empty state dengan icon dan pesan
- Success/error feedback dengan Alert
- Smooth navigation transitions

## 📱 Kompatibilitas

- **Platform**: Android & iOS
- **Minimum**: Android 5.0+ / iOS 13+
- **Orientasi**: Portrait (vertikal)
- **Offline**: 100% offline capable

## 🚀 Keunggulan

1. **Mudah Digunakan**: Interface sederhana dan intuitif
2. **Cepat**: Tidak perlu koneksi internet
3. **Aman**: Data tersimpan lokal di perangkat
4. **Lengkap**: Semua fitur pencatatan keuangan dasar
5. **Modern**: Desain minimalis dan clean
6. **Gratis**: Tidak ada biaya berlangganan
