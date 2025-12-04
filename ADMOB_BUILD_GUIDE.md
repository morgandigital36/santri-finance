# Panduan Build Aplikasi dengan AdMob

## Langkah-langkah Build

### 1. Persiapan

#### Install Dependencies
```bash
cd santri-finance
npm install
```

#### Verifikasi Konfigurasi
Pastikan file `app.json` sudah memiliki konfigurasi AdMob:
```json
{
  "expo": {
    "android": {
      "config": {
        "googleMobileAdsAppId": "ca-app-pub-8641595089112741~3355851684"
      }
    },
    "ios": {
      "config": {
        "googleMobileAdsAppId": "ca-app-pub-8641595089112741~3355851684"
      }
    }
  }
}
```

### 2. Testing Lokal (Development)

```bash
# Start Expo development server
npm start

# Atau langsung ke Android
npm run android
```

**Catatan**: Saat development, aplikasi akan menampilkan Test Ads dari Google.

### 3. Build APK untuk Testing (Preview)

```bash
# Build APK preview
npx eas build --platform android --profile preview

# Tunggu hingga build selesai
# Download APK dari link yang diberikan
# Install di device Android untuk testing
```

### 4. Build Production (Google Play Store)

```bash
# Build AAB untuk production
npx eas build --platform android --profile production

# Tunggu hingga build selesai
# Download AAB file
# Upload ke Google Play Console
```

## Perbedaan Test Ads vs Real Ads

### Test Ads (Development)
- Muncul saat `__DEV__ = true`
- Menggunakan Test Ad Unit ID dari Google
- Tidak menghasilkan revenue
- Aman untuk testing tanpa melanggar kebijakan AdMob

### Real Ads (Production)
- Muncul saat aplikasi di-build untuk production
- Menggunakan Ad Unit ID yang sebenarnya
- Menghasilkan revenue
- Harus mematuhi kebijakan AdMob

## Checklist Sebelum Build Production

- [ ] Verifikasi AdMob App ID sudah benar
- [ ] Verifikasi Ad Unit ID sudah benar
- [ ] Test aplikasi dengan Test Ads
- [ ] Pastikan banner tidak menghalangi konten
- [ ] Pastikan tidak ada auto-click atau klik paksa
- [ ] Update versi di `app.json`
- [ ] Update CHANGELOG.md

## Troubleshooting

### Banner tidak muncul di development?
1. Cek koneksi internet
2. Restart Metro bundler: `npm start --clear`
3. Tunggu beberapa detik untuk loading ads

### Error saat build?
1. Clear EAS cache: `npx eas build --platform android --clear-cache`
2. Cek EAS credentials: `npx eas credentials`
3. Update EAS CLI: `npm install -g eas-cli`

### Banner tidak muncul di production?
1. Tunggu 24-48 jam setelah upload ke Play Store
2. Pastikan aplikasi sudah di-review oleh Google AdMob
3. Cek AdMob Console untuk status approval

## Monitoring

### AdMob Console
1. Login ke [AdMob Console](https://apps.admob.com/)
2. Pilih aplikasi "Santri Finance"
3. Monitor:
   - Impressions (berapa kali iklan ditampilkan)
   - Clicks (berapa kali iklan diklik)
   - Revenue (pendapatan)
   - Fill rate (persentase request yang terisi iklan)

### Best Practices
- Jangan klik iklan sendiri (melanggar kebijakan)
- Monitor performa iklan secara berkala
- Optimalkan placement jika perlu
- Patuhi kebijakan AdMob

## Informasi Penting

### AdMob IDs
- **App ID**: `ca-app-pub-8641595089112741~3355851684`
- **Banner Unit ID**: `ca-app-pub-8641595089112741/3713453646`

### Package Info
- **Package Name**: `com.santrifinance.app`
- **Bundle ID**: `com.santrifinance.app`

### EAS Project
- **Project ID**: `f222030d-a97c-422b-a1f3-f87208cd2953`
- **Owner**: `jistis`

## Referensi
- [EAS Build Documentation](https://docs.expo.dev/build/introduction/)
- [AdMob Policies](https://support.google.com/admob/answer/6128543)
- [React Native Google Mobile Ads](https://docs.page/invertase/react-native-google-mobile-ads)
