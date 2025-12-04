# 📊 Fitur Analitik - Santri Finance

Panduan lengkap fitur analitik untuk memantau tren keuangan Anda.

## 🎯 Apa itu Fitur Analitik?

Fitur analitik membantu Anda memahami pola keuangan dengan visualisasi grafik dan indikator tren. Anda bisa melihat bagaimana pemasukan dan pengeluaran berubah dari waktu ke waktu.

## 📈 Grafik 6 Bulan Terakhir

### Grafik Pemasukan
- **Warna**: Hijau
- **Menampilkan**: Total pemasukan per bulan selama 6 bulan terakhir
- **Format**: Grafik batang vertikal
- **Label**: Nama bulan (Jan, Feb, Mar, dll)

### Grafik Pengeluaran
- **Warna**: Merah
- **Menampilkan**: Total pengeluaran per bulan selama 6 bulan terakhir
- **Format**: Grafik batang vertikal
- **Label**: Nama bulan (Jan, Feb, Mar, dll)

### Cara Membaca Grafik
1. **Tinggi Batang**: Semakin tinggi, semakin besar jumlahnya
2. **Angka di Atas**: Menunjukkan jumlah dalam ribuan (contoh: 500k = Rp 500.000)
3. **Label Bulan**: Bulan dalam bahasa Indonesia
4. **Perbandingan**: Bandingkan tinggi batang antar bulan

## 📊 Trend Indicator

### Apa itu Trend?
Trend menunjukkan perubahan bulan ini dibandingkan bulan lalu dalam bentuk persentase.

### Indikator Pemasukan

#### 🟢 Hijau + Panah Atas (↑)
- **Arti**: Pemasukan naik
- **Contoh**: +25.5% vs bulan lalu
- **Interpretasi**: Bagus! Pemasukan meningkat

#### 🔴 Merah + Panah Bawah (↓)
- **Arti**: Pemasukan turun
- **Contoh**: -15.2% vs bulan lalu
- **Interpretasi**: Perlu perhatian, pemasukan menurun

### Indikator Pengeluaran

#### 🟢 Hijau + Panah Bawah (↓)
- **Arti**: Pengeluaran turun
- **Contoh**: -20.0% vs bulan lalu
- **Interpretasi**: Bagus! Pengeluaran berkurang, lebih hemat

#### 🔴 Merah + Panah Atas (↑)
- **Arti**: Pengeluaran naik
- **Contoh**: +30.5% vs bulan lalu
- **Interpretasi**: Perlu kontrol, pengeluaran meningkat

### Cara Menghitung Trend
```
Trend = ((Bulan Ini - Bulan Lalu) / Bulan Lalu) × 100%
```

**Contoh:**
- Pemasukan bulan lalu: Rp 500.000
- Pemasukan bulan ini: Rp 625.000
- Trend: ((625.000 - 500.000) / 500.000) × 100% = +25%

## 💡 Cara Menggunakan Analitik

### 1. Buka Halaman Laporan
- Tap tab **Laporan** di bottom navigation
- Scroll ke bagian "Analitik 6 Bulan Terakhir"

### 2. Lihat Grafik Pemasukan
- Perhatikan tinggi batang setiap bulan
- Cari pola: apakah cenderung naik, turun, atau stabil?
- Lihat trend indicator di kanan atas

### 3. Lihat Grafik Pengeluaran
- Bandingkan dengan grafik pemasukan
- Idealnya: pemasukan lebih tinggi dari pengeluaran
- Perhatikan bulan dengan pengeluaran tinggi

### 4. Analisis Trend
- Jika pemasukan naik (hijau ↑): Pertahankan!
- Jika pemasukan turun (merah ↓): Cari cara tambah pemasukan
- Jika pengeluaran naik (merah ↑): Kurangi pengeluaran tidak penting
- Jika pengeluaran turun (hijau ↓): Pertahankan kebiasaan hemat!

## 📋 Contoh Skenario

### Skenario 1: Keuangan Sehat
```
Pemasukan: +15% (hijau ↑)
Pengeluaran: -10% (hijau ↓)
```
**Interpretasi**: Sangat bagus! Pemasukan naik dan pengeluaran turun.
**Aksi**: Pertahankan pola ini, sisihkan lebih banyak untuk tabungan.

### Skenario 2: Perlu Perhatian
```
Pemasukan: -20% (merah ↓)
Pengeluaran: +25% (merah ↑)
```
**Interpretasi**: Perlu perhatian! Pemasukan turun tapi pengeluaran naik.
**Aksi**: Kurangi pengeluaran tidak penting, cari tambahan pemasukan.

### Skenario 3: Stabil
```
Pemasukan: +5% (hijau ↑)
Pengeluaran: +3% (merah ↑)
```
**Interpretasi**: Cukup baik, pemasukan masih lebih tinggi dari pengeluaran.
**Aksi**: Jaga keseimbangan, kontrol pengeluaran agar tidak melebihi pemasukan.

## 🎯 Tips Menggunakan Analitik

### 1. Cek Rutin
- Lihat analitik setiap minggu
- Perhatikan perubahan tren
- Ambil aksi cepat jika ada masalah

### 2. Bandingkan Bulan
- Lihat bulan mana pemasukan tertinggi
- Lihat bulan mana pengeluaran tertinggi
- Cari pola: apakah ada bulan tertentu yang selalu tinggi?

### 3. Set Target
- Target pemasukan: Usahakan naik setiap bulan
- Target pengeluaran: Usahakan turun atau stabil
- Target saldo: Usahakan selalu positif dan bertambah

### 4. Evaluasi Kebiasaan
- Jika pengeluaran tinggi: Cek transaksi apa yang paling banyak
- Jika pemasukan rendah: Cari cara tambah pemasukan
- Jika saldo turun: Kurangi pengeluaran tidak penting

## 📊 Memahami Data

### Data yang Digunakan
- **6 Bulan Terakhir**: Dari bulan ini mundur 6 bulan
- **Total Per Bulan**: Semua transaksi dalam 1 bulan dijumlahkan
- **Perbandingan**: Bulan ini vs bulan lalu

### Akurasi Data
- Data real-time dari transaksi Anda
- Update otomatis setiap kali ada transaksi baru
- Tidak ada delay atau lag

### Batasan
- Hanya menampilkan 6 bulan terakhir
- Trend hanya membandingkan 2 bulan terakhir
- Grafik otomatis menyesuaikan skala

## 🔍 FAQ

**Q: Kenapa grafik saya kosong?**
A: Belum ada transaksi dalam 6 bulan terakhir. Mulai catat transaksi untuk melihat grafik.

**Q: Kenapa trend 0%?**
A: Tidak ada perubahan antara bulan ini dan bulan lalu, atau belum ada data bulan lalu.

**Q: Apa arti angka di atas batang?**
A: Jumlah dalam ribuan. Contoh: 500k = Rp 500.000

**Q: Bagaimana jika bulan lalu tidak ada transaksi?**
A: Trend akan menunjukkan 100% jika bulan ini ada transaksi.

**Q: Apakah data bisa di-export?**
A: Fitur export akan datang di update berikutnya.

## 🎨 Desain

### Warna
- **Hijau (#059669)**: Pemasukan, tren positif
- **Merah (#DC2626)**: Pengeluaran, tren negatif
- **Abu-abu (#6B7280)**: Label dan teks sekunder

### Layout
- Grafik pemasukan di atas
- Grafik pengeluaran di bawah
- Trend indicator di kanan atas setiap grafik
- Responsive untuk semua ukuran layar

### Interaksi
- Scroll untuk melihat semua konten
- Tidak ada tap/click interaction (view only)
- Auto-refresh saat ada transaksi baru

## 🚀 Update Mendatang

Fitur analitik yang akan datang:
- [ ] Grafik garis (line chart)
- [ ] Perbandingan side-by-side
- [ ] Filter by date range
- [ ] Export grafik sebagai gambar
- [ ] Prediksi bulan depan
- [ ] Kategori pengeluaran terbanyak
- [ ] Rata-rata per bulan
- [ ] Target vs actual

---

**Gunakan analitik untuk membuat keputusan keuangan yang lebih baik! 📊**
