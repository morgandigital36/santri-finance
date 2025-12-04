# 📊 Preview Fitur Analitik

## Tampilan Halaman Laporan (Updated)

```
┌─────────────────────────────────────────┐
│  📱 Santri Finance - Laporan            │
├─────────────────────────────────────────┤
│                                         │
│  ┌───────────────────────────────────┐  │
│  │ 💰 Saldo Saat Ini                 │  │
│  │ Rp 1.500.000                      │  │
│  └───────────────────────────────────┘  │
│                                         │
│  📊 Analitik 6 Bulan Terakhir           │
│                                         │
│  ┌───────────────────────────────────┐  │
│  │ 📈 Pemasukan          🟢 ↑ 25.5% │  │
│  │                    vs bulan lalu  │  │
│  │                                   │  │
│  │  ┌─┐                              │  │
│  │  │█│     ┌─┐                      │  │
│  │  │█│ ┌─┐ │█│ ┌─┐     ┌─┐         │  │
│  │  │█│ │█│ │█│ │█│ ┌─┐ │█│         │  │
│  │  └─┘ └─┘ └─┘ └─┘ └─┘ └─┘         │  │
│  │  Jul Agu Sep Okt Nov Des          │  │
│  └───────────────────────────────────┘  │
│                                         │
│  ┌───────────────────────────────────┐  │
│  │ 📉 Pengeluaran        🟢 ↓ 10.2% │  │
│  │                    vs bulan lalu  │  │
│  │                                   │  │
│  │      ┌─┐                          │  │
│  │  ┌─┐ │█│                          │  │
│  │  │█│ │█│ ┌─┐ ┌─┐     ┌─┐         │  │
│  │  │█│ │█│ │█│ │█│ ┌─┐ │█│         │  │
│  │  └─┘ └─┘ └─┘ └─┘ └─┘ └─┘         │  │
│  │  Jul Agu Sep Okt Nov Des          │  │
│  └───────────────────────────────────┘  │
│                                         │
│  📅 Ringkasan Hari Ini                  │
│  ┌───────────────────────────────────┐  │
│  │ 📈 Pemasukan    📉 Pengeluaran    │  │
│  │ Rp 50.000       Rp 25.000         │  │
│  └───────────────────────────────────┘  │
│                                         │
│  📊 Ringkasan Total                     │
│  ┌─────┐ ┌─────┐ ┌─────┐              │
│  │ 💰  │ │ 📈  │ │ 📉  │              │
│  │ 2M  │ │ 500k│ │ 1M  │              │
│  └─────┘ └─────┘ └─────┘              │
│                                         │
│  📝 Transaksi Terakhir                  │
│  ┌───────────────────────────────────┐  │
│  │ 🟢 Uang dari orang tua  +50.000   │  │
│  │ 🔴 Beli buku           -20.000    │  │
│  │ 🟢 Hadiah              +100.000   │  │
│  └───────────────────────────────────┘  │
│                                         │
└─────────────────────────────────────────┘
```

## Komponen Analitik

### 1. Grafik Batang (Bar Chart)
```
Tinggi batang = Jumlah transaksi
Warna hijau   = Pemasukan
Warna merah   = Pengeluaran
Label bawah   = Nama bulan
Angka atas    = Jumlah (dalam ribuan)
```

### 2. Trend Indicator
```
┌─────────────────────┐
│ 🟢 ↑ 25.5%          │  ← Hijau + Naik = Bagus (Pemasukan)
│ vs bulan lalu       │
└─────────────────────┘

┌─────────────────────┐
│ 🔴 ↓ 15.2%          │  ← Merah + Turun = Perlu Perhatian (Pemasukan)
│ vs bulan lalu       │
└─────────────────────┘

┌─────────────────────┐
│ 🟢 ↓ 10.2%          │  ← Hijau + Turun = Bagus (Pengeluaran)
│ vs bulan lalu       │
└─────────────────────┘

┌─────────────────────┐
│ 🔴 ↑ 30.5%          │  ← Merah + Naik = Perlu Kontrol (Pengeluaran)
│ vs bulan lalu       │
└─────────────────────┘
```

## Interpretasi Warna

### Pemasukan (Income)
- **🟢 Hijau**: Tren positif (naik)
- **🔴 Merah**: Tren negatif (turun)

### Pengeluaran (Expense)
- **🟢 Hijau**: Tren positif (turun = lebih hemat)
- **🔴 Merah**: Tren negatif (naik = boros)

## Contoh Data

### Bulan Juli - Desember 2024

#### Pemasukan
```
Jul: Rp 400.000  ▓▓▓▓▓▓▓▓
Agu: Rp 450.000  ▓▓▓▓▓▓▓▓▓
Sep: Rp 500.000  ▓▓▓▓▓▓▓▓▓▓
Okt: Rp 480.000  ▓▓▓▓▓▓▓▓▓
Nov: Rp 520.000  ▓▓▓▓▓▓▓▓▓▓▓
Des: Rp 650.000  ▓▓▓▓▓▓▓▓▓▓▓▓▓
                 ↑ +25% vs Nov
```

#### Pengeluaran
```
Jul: Rp 350.000  ▓▓▓▓▓▓▓
Agu: Rp 400.000  ▓▓▓▓▓▓▓▓
Sep: Rp 380.000  ▓▓▓▓▓▓▓▓
Okt: Rp 360.000  ▓▓▓▓▓▓▓
Nov: Rp 420.000  ▓▓▓▓▓▓▓▓▓
Des: Rp 380.000  ▓▓▓▓▓▓▓▓
                 ↓ -9.5% vs Nov
```

## Fitur Teknis

### Data Processing
- Real-time calculation
- Auto-refresh on new transaction
- 6 months rolling window
- Month-over-month comparison

### Performance
- Lightweight rendering
- No external chart library
- Native React Native components
- Smooth scrolling

### Responsive Design
- Adapts to screen width
- Dynamic bar width
- Scalable chart height
- Readable on all devices

## User Experience

### Visual Hierarchy
1. **Saldo** (paling penting) - Kartu besar di atas
2. **Analitik** (insight) - Grafik visual
3. **Ringkasan** (detail) - Angka-angka
4. **Transaksi** (history) - List terakhir

### Color Psychology
- **Hijau**: Positif, aman, bagus
- **Merah**: Perhatian, warning, perlu aksi
- **Abu-abu**: Netral, informasi

### Interaction
- **Scroll**: Lihat semua konten
- **Visual**: Tidak perlu tap/click
- **Auto-update**: Real-time data

## Benefits

### Untuk Santri/Siswa
✅ Mudah memahami pola keuangan
✅ Visual yang menarik dan jelas
✅ Motivasi untuk hemat
✅ Belajar analisis data sederhana

### Untuk Orang Tua
✅ Monitor keuangan anak
✅ Lihat tren pengeluaran
✅ Evaluasi uang saku
✅ Edukasi finansial

### Untuk Pendidik
✅ Ajarkan literasi keuangan
✅ Contoh visualisasi data
✅ Praktik budgeting
✅ Life skills

## Next Features

### Coming Soon
- [ ] Tap bar untuk detail
- [ ] Zoom in/out grafik
- [ ] Export grafik sebagai gambar
- [ ] Perbandingan tahun ke tahun
- [ ] Prediksi bulan depan
- [ ] Goal setting & tracking

### Future
- [ ] Multiple chart types (line, pie)
- [ ] Custom date range
- [ ] Category breakdown
- [ ] Budget vs actual
- [ ] Savings rate
- [ ] Financial health score

---

**Fitur analitik membuat Santri Finance lebih dari sekedar pencatat - menjadi asisten keuangan pribadi! 📊✨**
