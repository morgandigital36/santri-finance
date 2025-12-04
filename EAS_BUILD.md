# EAS Build Guide - Santri Finance

Panduan lengkap untuk build aplikasi menggunakan EAS (Expo Application Service).

## 📋 Prasyarat

1. **Akun Expo**
   - Daftar di: https://expo.dev/signup
   - Atau login dengan akun yang sudah ada

2. **EAS CLI** (Sudah terinstall)
   ```bash
   npm install -g eas-cli
   ```

3. **Login ke EAS**
   ```bash
   eas login
   ```

## 🚀 Build APK untuk Android

### Build Preview (Testing)
Build APK untuk testing internal:

```bash
eas build --platform android --profile preview
```

**Keuntungan:**
- Cepat (sekitar 10-15 menit)
- File APK bisa langsung diinstall
- Cocok untuk testing

### Build Production (Release)
Build APK untuk distribusi ke pengguna:

```bash
eas build --platform android --profile production
```

**Keuntungan:**
- Optimized dan minified
- Auto increment version
- Siap untuk distribusi

### Build Development (Debug)
Build untuk development dengan hot reload:

```bash
eas build --platform android --profile development
```

## 📱 Cara Install APK

### Setelah Build Selesai:

1. **Download APK**
   - Buka link yang diberikan di terminal
   - Atau buka: https://expo.dev/accounts/jistis/projects/santri-finance/builds
   - Download file APK

2. **Install di HP Android**
   - Transfer APK ke HP
   - Buka file APK
   - Izinkan "Install from Unknown Sources"
   - Install aplikasi

3. **Distribusi ke Pengguna**
   - Share link download dari Expo
   - Atau upload APK ke Google Drive/hosting lain

## 🔧 Konfigurasi Build

File `eas.json` sudah dikonfigurasi dengan 3 profile:

### 1. Development
```json
{
  "developmentClient": true,
  "distribution": "internal",
  "android": {
    "buildType": "apk"
  }
}
```

### 2. Preview
```json
{
  "distribution": "internal",
  "android": {
    "buildType": "apk"
  }
}
```

### 3. Production
```json
{
  "autoIncrement": true,
  "android": {
    "buildType": "apk"
  }
}
```

## 📊 Build Status

Cek status build di:
- Terminal (real-time)
- Web: https://expo.dev/accounts/jistis/projects/santri-finance/builds

## 🎯 Workflow Recommended

### Untuk Testing:
```bash
# 1. Build preview
eas build --platform android --profile preview

# 2. Download APK
# 3. Test di HP

# 4. Jika ada bug, fix code
# 5. Build ulang
```

### Untuk Release:
```bash
# 1. Pastikan semua fitur sudah OK
# 2. Update version di app.json (optional, auto increment)
# 3. Build production
eas build --platform android --profile production

# 4. Download APK
# 5. Distribusi ke pengguna
```

## 📦 Build AAB (Google Play Store)

Jika ingin upload ke Google Play Store, gunakan AAB:

```bash
# Edit eas.json, ganti buildType menjadi "aab"
# Atau build dengan flag:
eas build --platform android --profile production
```

Kemudian submit ke Play Store:
```bash
eas submit --platform android
```

## 🔐 Signing Credentials

EAS akan otomatis handle signing credentials:
- Keystore akan dibuat otomatis
- Tersimpan aman di Expo servers
- Bisa di-download jika diperlukan

### Download Credentials:
```bash
eas credentials
```

## 💡 Tips

### 1. Build Pertama Kali
Build pertama akan lebih lama (15-20 menit) karena:
- Setup environment
- Download dependencies
- Generate credentials

### 2. Build Berikutnya
Build berikutnya lebih cepat (5-10 menit) karena:
- Cache dependencies
- Reuse credentials

### 3. Monitor Build
```bash
# Lihat log real-time
eas build:list

# Lihat detail build tertentu
eas build:view [BUILD_ID]
```

### 4. Cancel Build
```bash
eas build:cancel
```

### 5. Build Lokal (Jika Ingin)
```bash
eas build --platform android --local
```

Note: Memerlukan Android SDK terinstall.

## 🌐 Project Info

- **Project ID**: f222030d-a97c-422b-a1f3-f87208cd2953
- **Project URL**: https://expo.dev/accounts/jistis/projects/santri-finance
- **Owner**: @jistis
- **Package Name**: com.santrifinance.app

## 📱 Build Profiles Comparison

| Profile | Use Case | Build Time | File Size | Distribution |
|---------|----------|------------|-----------|--------------|
| Development | Debug & Testing | ~15 min | Large | Internal |
| Preview | Internal Testing | ~10 min | Medium | Internal |
| Production | Release | ~10 min | Small | Public |

## 🔄 Update Aplikasi

### Update Minor (Bug Fix):
1. Fix bug di code
2. Build dengan profile yang sama
3. Distribusi APK baru

### Update Major (New Features):
1. Update version di `app.json`
2. Build production
3. Distribusi APK baru

## 📝 Checklist Sebelum Build

- [ ] Code sudah di-test
- [ ] Tidak ada error di console
- [ ] Icon dan splash screen sudah OK
- [ ] app.json sudah dikonfigurasi dengan benar
- [ ] Version number sudah di-update (jika perlu)
- [ ] Login ke EAS: `eas login`

## 🚨 Troubleshooting

### Build Failed
```bash
# Cek log detail
eas build:view [BUILD_ID]

# Coba build ulang
eas build --platform android --profile preview --clear-cache
```

### Credentials Error
```bash
# Reset credentials
eas credentials

# Pilih "Remove credentials"
# Build ulang
```

### Out of Memory
Build di cloud, jadi tidak ada masalah memory lokal!

## 📞 Support

- Expo Docs: https://docs.expo.dev/build/introduction/
- EAS Build: https://docs.expo.dev/build-reference/eas-json/
- Forum: https://forums.expo.dev/

## 🎉 Quick Commands

```bash
# Login
eas login

# Build preview APK
eas build -p android --profile preview

# Build production APK
eas build -p android --profile production

# Lihat builds
eas build:list

# Download APK
# Buka link dari terminal atau expo.dev
```

---

**Happy Building! 🚀**
