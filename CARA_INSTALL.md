# Cara Install dan Menjalankan Aplikasi

## Prasyarat

Sebelum menjalankan aplikasi, pastikan Anda sudah menginstall:

1. **Node.js** (versi 18 atau lebih baru)
   - Download dari: https://nodejs.org/

2. **Expo Go** (untuk testing di HP)
   - Android: https://play.google.com/store/apps/details?id=host.exp.exponent
   - iOS: https://apps.apple.com/app/expo-go/id982107779

## Langkah-langkah Install

### 1. Install Dependencies

Buka terminal/command prompt di folder `santri-finance`, lalu jalankan:

```bash
npm install
```

Tunggu hingga proses selesai (sekitar 2-5 menit tergantung koneksi internet).

### 2. Jalankan Aplikasi

Setelah install selesai, jalankan:

```bash
npm start
```

Atau untuk langsung ke Android:

```bash
npm run android
```

### 3. Testing di HP

**Cara 1: Menggunakan Expo Go (Paling Mudah)**

1. Pastikan HP dan komputer terhubung ke WiFi yang sama
2. Install aplikasi **Expo Go** di HP Anda
3. Jalankan `npm start` di terminal
4. Scan QR code yang muncul menggunakan:
   - Android: Buka Expo Go, tekan "Scan QR Code"
   - iOS: Buka Camera, arahkan ke QR code

**Cara 2: Build APK untuk Android**

Untuk membuat file APK yang bisa diinstall langsung:

```bash
npx expo build:android
```

Atau menggunakan EAS Build (lebih baru):

```bash
npm install -g eas-cli
eas build --platform android
```

## Troubleshooting

### Error: "npm install" gagal
- Coba hapus folder `node_modules` dan file `package-lock.json`
- Jalankan `npm install` lagi

### Error: "Metro bundler" tidak bisa connect
- Pastikan HP dan komputer di WiFi yang sama
- Coba restart aplikasi Expo Go
- Coba jalankan `npm start --tunnel`

### Error: "Unable to resolve module"
- Jalankan: `npm start --reset-cache`

### Aplikasi crash saat dibuka
- Pastikan semua dependencies sudah terinstall
- Cek console untuk error message
- Coba restart Metro bundler

## Tips

1. **Development Mode**: Gunakan Expo Go untuk testing cepat
2. **Production Mode**: Build APK untuk distribusi ke pengguna
3. **Hot Reload**: Setiap perubahan code akan otomatis reload di aplikasi
4. **Debug**: Shake HP untuk membuka developer menu

## Perintah Berguna

```bash
# Jalankan development server
npm start

# Jalankan di Android emulator
npm run android

# Jalankan di iOS simulator (hanya di Mac)
npm run ios

# Jalankan di web browser
npm run web

# Clear cache
npm start --reset-cache
```

## Kontak Support

Jika mengalami masalah, silakan hubungi developer atau buat issue di repository.
