# Troubleshooting Guide

## ❌ Error: Out of Memory

### Gejala
```
Fatal process out of memory: Zone
Error: Data cannot be cloned, out of memory
```

### Penyebab
Node.js kehabisan memory saat Metro bundler melakukan caching, terutama di Windows.

### Solusi

#### Solusi 1: Gunakan Script dengan Memory Limit (Sudah Dikonfigurasi)
```bash
npm start
```

Script sudah dikonfigurasi dengan `NODE_OPTIONS=--max-old-space-size=4096` untuk meningkatkan memory limit.

#### Solusi 2: Clear Cache
```bash
npm run clear
```

Atau manual:
```bash
npx expo start --clear
```

#### Solusi 3: Hapus Cache Manual
```bash
# Hapus folder cache
rmdir /s /q node_modules\.cache
rmdir /s /q .expo

# Restart
npm start
```

#### Solusi 4: Restart Komputer
Kadang memory leak dari proses sebelumnya. Restart komputer dan coba lagi.

#### Solusi 5: Gunakan Tunnel Mode (Lebih Ringan)
```bash
npx expo start --tunnel
```

#### Solusi 6: Build Langsung ke Android (Skip Web Bundle)
```bash
npm run android
```

Ini akan skip web bundling dan langsung build untuk Android.

---

## ❌ Error: npm install gagal

### Solusi
```bash
# Hapus node_modules dan package-lock.json
rmdir /s /q node_modules
del package-lock.json

# Install ulang
npm install
```

---

## ❌ Error: Metro bundler tidak bisa connect

### Solusi 1: Pastikan WiFi Sama
Pastikan HP dan komputer terhubung ke WiFi yang sama.

### Solusi 2: Gunakan Tunnel Mode
```bash
npx expo start --tunnel
```

### Solusi 3: Restart Expo Go
Tutup dan buka ulang aplikasi Expo Go di HP.

---

## ❌ Error: Unable to resolve module

### Solusi
```bash
# Clear cache dan restart
npx expo start --clear
```

---

## ❌ Aplikasi crash saat dibuka

### Solusi 1: Cek Console
Lihat error message di terminal untuk detail error.

### Solusi 2: Reload Aplikasi
Di Expo Go, shake HP dan pilih "Reload".

### Solusi 3: Reinstall Dependencies
```bash
rmdir /s /q node_modules
npm install
npm start
```

---

## ❌ QR Code tidak muncul

### Solusi
```bash
# Gunakan tunnel mode
npx expo start --tunnel
```

---

## ❌ Build APK gagal

### Solusi 1: Gunakan EAS Build
```bash
npm install -g eas-cli
eas login
eas build --platform android
```

### Solusi 2: Gunakan Expo Build (Legacy)
```bash
expo build:android
```

---

## 💡 Tips Umum

### 1. Selalu Clear Cache Jika Ada Masalah
```bash
npm run clear
```

### 2. Restart Metro Bundler
Tekan `Ctrl+C` di terminal, lalu `npm start` lagi.

### 3. Restart Expo Go
Tutup dan buka ulang aplikasi di HP.

### 4. Cek Versi Node.js
Pastikan menggunakan Node.js versi 18 atau lebih baru:
```bash
node --version
```

### 5. Update Expo CLI
```bash
npm install -g expo-cli@latest
```

### 6. Gunakan Android Emulator
Jika HP tidak bisa connect, gunakan Android emulator:
```bash
npm run android
```

---

## 🔧 Konfigurasi Optimal untuk Windows

File `metro.config.js` sudah dikonfigurasi dengan:
- `maxWorkers: 2` - Batasi worker untuk hemat memory
- Optimized transformer config

File `package.json` sudah dikonfigurasi dengan:
- `NODE_OPTIONS=--max-old-space-size=4096` - Memory limit 4GB

---

## 📱 Testing Alternatif

### 1. Expo Go (Paling Mudah)
- Install Expo Go di HP
- Scan QR code
- Langsung test

### 2. Android Emulator
```bash
npm run android
```

### 3. Web Browser (Untuk UI Testing)
```bash
npm run web
```

Note: Beberapa fitur native mungkin tidak work di web.

---

## 🆘 Masih Bermasalah?

### Cek System Requirements
- Node.js 18+
- npm 8+
- RAM minimal 8GB (recommended 16GB)
- Storage minimal 5GB free space

### Reinstall dari Awal
```bash
# Hapus project
cd ..
rmdir /s /q santri-finance

# Clone/download ulang
# Install dependencies
cd santri-finance
npm install
npm start
```

### Gunakan Development Mode Minimal
Jika masih out of memory, coba jalankan dengan minimal features:
```bash
npx expo start --no-dev --minify
```

---

## 📞 Kontak Support

Jika masih mengalami masalah setelah mencoba semua solusi di atas, silakan:
1. Screenshot error message
2. Catat langkah-langkah yang sudah dicoba
3. Hubungi developer

---

## ✅ Checklist Troubleshooting

Sebelum meminta bantuan, pastikan sudah mencoba:

- [ ] Clear cache: `npm run clear`
- [ ] Restart Metro bundler
- [ ] Restart Expo Go di HP
- [ ] Restart komputer
- [ ] Reinstall node_modules
- [ ] Cek versi Node.js
- [ ] Pastikan WiFi sama
- [ ] Coba tunnel mode
- [ ] Coba Android emulator
