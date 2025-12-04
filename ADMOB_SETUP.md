# Setup Google AdMob di Santri Finance

## Informasi AdMob
- **AdMob App ID**: `ca-app-pub-8641595089112741~3355851684`
- **AdMob Banner Unit ID**: `ca-app-pub-8641595089112741/3713453646`

## Fitur yang Sudah Diimplementasi

### 1. Banner Ads di Semua Halaman
Banner iklan telah dipasang di semua halaman aplikasi:
- ✅ Halaman Beranda (HomeScreen)
- ✅ Halaman Pemasukan (IncomeScreen)
- ✅ Halaman Pengeluaran (ExpenseScreen)
- ✅ Halaman Laporan (ReportScreen)

### 2. Posisi Banner
Banner ditempatkan di bagian bawah setiap halaman, di atas navigation bar, sesuai dengan kebijakan AdMob:
- Tidak menghalangi konten utama
- Tidak terlalu dekat dengan tombol interaktif
- Menggunakan ANCHORED_ADAPTIVE_BANNER untuk responsif di berbagai ukuran layar

### 3. Mode Testing
- Saat development (`__DEV__ = true`), aplikasi menggunakan Test Ads dari Google
- Saat production, aplikasi menggunakan Ad Unit ID yang sebenarnya

## Kebijakan AdMob yang Dipatuhi

### ✅ Penempatan Iklan yang Benar
1. **Tidak menghalangi konten**: Banner ditempatkan di bagian bawah, tidak menutupi konten penting
2. **Jarak yang cukup**: Ada jarak antara banner dan elemen interaktif (FAB button)
3. **Ukuran responsif**: Menggunakan ANCHORED_ADAPTIVE_BANNER yang menyesuaikan dengan lebar layar

### ✅ Tidak Melanggar Aturan
1. **Tidak ada klik paksa**: User tidak dipaksa untuk klik iklan
2. **Tidak ada incentive**: Tidak ada reward untuk klik iklan
3. **Tidak ada misleading**: Iklan tidak dibuat menyerupai konten aplikasi
4. **Tidak ada auto-refresh berlebihan**: Banner menggunakan refresh rate default dari AdMob

### ✅ Konten yang Sesuai
1. Aplikasi keuangan untuk santri adalah konten yang family-friendly
2. Tidak ada konten dewasa, kekerasan, atau yang melanggar kebijakan Google

## Cara Build Aplikasi

### Development (Testing)
```bash
npm start
# atau
npx expo start
```

### Production Build dengan EAS

#### 1. Build APK untuk Testing
```bash
npx eas build --platform android --profile preview
```

#### 2. Build untuk Production
```bash
npx eas build --platform android --profile production
```

## Catatan Penting

### 1. Google Services File
Untuk production build, Anda perlu menambahkan file konfigurasi:
- **Android**: `google-services.json` (dari Firebase Console)
- **iOS**: `GoogleService-Info.plist` (dari Firebase Console)

### 2. Testing Ads
Selama development, aplikasi akan otomatis menggunakan Test Ads. Jangan khawatir jika melihat iklan test.

### 3. Real Ads
Real ads akan muncul setelah:
1. Build production
2. Upload ke Google Play Store
3. Aplikasi di-review dan disetujui oleh Google AdMob

### 4. Monetisasi
- Banner ads akan mulai menghasilkan revenue setelah aplikasi live
- Pastikan tidak melakukan klik sendiri pada iklan (melanggar kebijakan AdMob)
- Monitor performa iklan melalui AdMob Console

## Troubleshooting

### Banner tidak muncul?
1. Pastikan internet tersambung
2. Cek apakah AdMob App ID sudah benar di `app.json`
3. Cek apakah Ad Unit ID sudah benar di `src/components/AdBanner.js`
4. Tunggu beberapa saat, iklan mungkin sedang loading

### Error saat build?
1. Pastikan sudah install dependencies: `npm install`
2. Clear cache: `npx expo start --clear`
3. Rebuild: `npx eas build --platform android --clear-cache`

## Struktur File AdMob

```
santri-finance/
├── src/
│   └── components/
│       └── AdBanner.js          # Komponen banner reusable
├── app.json                      # Konfigurasi AdMob App ID
└── ADMOB_SETUP.md               # Dokumentasi ini
```

## Update Changelog

Tambahkan ke CHANGELOG.md:
```markdown
## [1.2.0] - 2024-12-04

### Added
- Integrasi Google AdMob banner ads di semua halaman
- Banner ads responsif dengan ANCHORED_ADAPTIVE_BANNER
- Mode testing untuk development
- Dokumentasi setup AdMob

### Changed
- Update versi aplikasi ke 1.2.0
```

## Referensi
- [Google AdMob Policies](https://support.google.com/admob/answer/6128543)
- [React Native Google Mobile Ads](https://docs.page/invertase/react-native-google-mobile-ads)
- [Expo AdMob Guide](https://docs.expo.dev/versions/latest/sdk/admob/)
