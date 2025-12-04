# 🚀 Cara Build Aplikasi dengan AdMob

## Langkah Cepat

### 1️⃣ Testing di Development

```bash
# Masuk ke folder project
cd santri-finance

# Install dependencies (jika belum)
npm install

# Jalankan aplikasi
npm start
```

**Hasil**: Aplikasi akan menampilkan **test ads** (iklan testing dari Google).

### 2️⃣ Build APK untuk Testing

```bash
# Build APK preview
npx eas build --platform android --profile preview
```

**Hasil**: 
- Tunggu 10-15 menit
- Download APK dari link yang diberikan
- Install di HP Android
- Test banner ads (masih test ads)

### 3️⃣ Build untuk Google Play Store

```bash
# Build AAB production
npx eas build --platform android --profile production
```

**Hasil**:
- Tunggu 10-15 menit
- Download file AAB
- Upload ke Google Play Console
- Setelah approved, banner akan menampilkan **real ads**

## 📱 Dimana Banner Muncul?

Banner iklan akan muncul di **bagian bawah** setiap halaman:

1. **Halaman Beranda** 🏠
   - Di bawah daftar uang saku bulanan
   - Di atas navigation bar

2. **Halaman Pemasukan** 📈
   - Di bawah daftar transaksi pemasukan
   - Di atas FAB button (+)

3. **Halaman Pengeluaran** 📉
   - Di bawah daftar transaksi pengeluaran
   - Di atas FAB button (+)

4. **Halaman Laporan** 📊
   - Di bawah semua konten laporan
   - Di atas navigation bar

## ⏱️ Timeline

### Development → Production

```
Hari 1: Development & Testing
├─ npm start (test ads muncul)
├─ Test semua halaman
└─ Pastikan banner tidak ganggu konten

Hari 2: Build Preview
├─ npx eas build --profile preview
├─ Download & install APK
└─ Test di device real

Hari 3: Build Production
├─ npx eas build --profile production
├─ Upload ke Google Play Console
└─ Submit untuk review

Hari 4-7: Waiting
├─ Google review aplikasi (1-3 hari)
├─ AdMob review ads placement (1-2 hari)
└─ Aplikasi approved

Hari 8+: Live & Monetize! 🎉
├─ Real ads mulai muncul
├─ Revenue mulai masuk
└─ Monitor di AdMob Console
```

## 💰 Kapan Mulai Dapat Uang?

1. **Setelah aplikasi live** di Google Play Store
2. **Setelah AdMob approved** (biasanya otomatis)
3. **Setelah user install** dan lihat iklan
4. **Pembayaran**: Setiap bulan jika revenue ≥ $100

## 📊 Cara Cek Revenue

1. Buka [AdMob Console](https://apps.admob.com/)
2. Login dengan akun Google
3. Pilih aplikasi "Santri Finance"
4. Lihat dashboard:
   - **Impressions**: Berapa kali iklan muncul
   - **Clicks**: Berapa kali iklan diklik
   - **Estimated earnings**: Perkiraan pendapatan

## ⚠️ Hal yang TIDAK BOLEH Dilakukan

❌ **Jangan klik iklan sendiri**
- Melanggar kebijakan AdMob
- Akun bisa di-banned
- Revenue tidak akan dibayar

❌ **Jangan suruh orang klik iklan**
- Melanggar kebijakan AdMob
- Dianggap invalid traffic

❌ **Jangan refresh berlebihan**
- Biarkan AdMob yang atur refresh rate
- Sudah optimal secara default

## ✅ Hal yang BOLEH Dilakukan

✅ **Promosikan aplikasi**
- Share ke teman, keluarga, komunitas
- Upload ke social media
- Buat konten tentang aplikasi

✅ **Update aplikasi**
- Tambah fitur baru
- Perbaiki bug
- Tingkatkan user experience

✅ **Monitor performa**
- Cek AdMob Console secara berkala
- Analisa user behavior
- Optimalkan placement jika perlu

## 🆘 Troubleshooting

### Banner tidak muncul?

**Solusi 1**: Cek internet
```bash
# Pastikan HP/emulator terkoneksi internet
```

**Solusi 2**: Restart Metro
```bash
npm start --clear
```

**Solusi 3**: Rebuild
```bash
npx eas build --platform android --clear-cache
```

### Error saat build?

**Solusi 1**: Update EAS CLI
```bash
npm install -g eas-cli@latest
```

**Solusi 2**: Clear cache
```bash
npx expo start --clear
```

**Solusi 3**: Reinstall dependencies
```bash
rm -rf node_modules
npm install
```

## 📞 Butuh Bantuan?

- Baca dokumentasi lengkap: `ADMOB_SETUP.md`
- Cek panduan build: `ADMOB_BUILD_GUIDE.md`
- Lihat changelog: `CHANGELOG.md` (versi 1.2.0)

## 🎯 Checklist Sebelum Build Production

- [ ] Test ads muncul di development
- [ ] Banner tidak ganggu konten
- [ ] Semua halaman sudah ada banner
- [ ] AdMob App ID sudah benar
- [ ] Ad Unit ID sudah benar
- [ ] Versi di app.json sudah diupdate
- [ ] CHANGELOG.md sudah diupdate

## 🎉 Selamat!

Aplikasi Santri Finance sekarang siap untuk menghasilkan revenue! 💰

**Next Steps**:
1. Build production
2. Upload ke Play Store
3. Tunggu approval
4. Promosikan aplikasi
5. Monitor revenue di AdMob Console

Good luck! 🚀
