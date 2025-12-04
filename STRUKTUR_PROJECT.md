# Struktur Project Santri Finance

## 📁 Struktur Folder

```
santri-finance/
│
├── assets/                          # Asset gambar (icon, splash)
│   ├── icon.png
│   ├── adaptive-icon.png
│   ├── splash-icon.png
│   └── favicon.png
│
├── src/                             # Source code utama
│   ├── screens/                     # Halaman-halaman aplikasi
│   │   ├── HomeScreen.js           # Halaman beranda & uang saku
│   │   ├── IncomeScreen.js         # Halaman pemasukan
│   │   ├── ExpenseScreen.js        # Halaman pengeluaran
│   │   └── ReportScreen.js         # Halaman laporan
│   │
│   └── utils/                       # Utility functions
│       ├── database.js             # Fungsi CRUD AsyncStorage
│       └── helpers.js              # Helper functions (format, dll)
│
├── node_modules/                    # Dependencies (auto-generated)
│
├── .gitignore                       # Git ignore file
├── App.js                           # Entry point & navigation setup
├── app.json                         # Konfigurasi Expo
├── index.js                         # Root component
├── package.json                     # NPM dependencies
├── package-lock.json                # NPM lock file
│
└── Dokumentasi/
    ├── README.md                    # Dokumentasi utama
    ├── CARA_INSTALL.md             # Panduan instalasi
    ├── PANDUAN.md                  # Panduan penggunaan
    ├── FITUR.md                    # Daftar fitur lengkap
    └── STRUKTUR_PROJECT.md         # File ini
```

## 📄 Penjelasan File Utama

### App.js
Entry point aplikasi yang mengatur:
- Navigation setup (Bottom Tab Navigator)
- Screen configuration
- Theme colors
- Tab bar icons
- Database initialization

### src/screens/HomeScreen.js
Halaman beranda yang menampilkan:
- Saldo saat ini
- Total pemasukan dan pengeluaran
- Daftar uang saku bulanan
- Form tambah uang saku bulanan

**State Management:**
- `balance`: Saldo saat ini
- `totalIncome`: Total pemasukan
- `totalExpense`: Total pengeluaran
- `monthlyAllowances`: Array uang saku bulanan
- `modalVisible`: Status modal form

**Functions:**
- `loadData()`: Load data dari AsyncStorage
- `handleAddAllowance()`: Tambah uang saku baru

### src/screens/IncomeScreen.js
Halaman pemasukan yang menampilkan:
- Total pemasukan
- Daftar pemasukan (grouped by date)
- Form tambah pemasukan
- Fungsi hapus pemasukan

**State Management:**
- `incomes`: Array data pemasukan
- `modalVisible`: Status modal form
- `amount`: Input jumlah
- `description`: Input keterangan

**Functions:**
- `loadData()`: Load data pemasukan
- `handleAddIncome()`: Tambah pemasukan baru
- `handleDelete()`: Hapus pemasukan

### src/screens/ExpenseScreen.js
Halaman pengeluaran yang menampilkan:
- Total pengeluaran
- Daftar pengeluaran (grouped by date)
- Form tambah pengeluaran
- Fungsi hapus pengeluaran

**State Management:**
- `expenses`: Array data pengeluaran
- `modalVisible`: Status modal form
- `amount`: Input jumlah
- `description`: Input keterangan

**Functions:**
- `loadData()`: Load data pengeluaran
- `handleAddExpense()`: Tambah pengeluaran baru
- `handleDelete()`: Hapus pengeluaran

### src/screens/ReportScreen.js
Halaman laporan yang menampilkan:
- Saldo saat ini
- Ringkasan hari ini (pemasukan & pengeluaran)
- Ringkasan total (uang saku, pemasukan, pengeluaran)
- 10 transaksi terakhir

**State Management:**
- `summary`: Object ringkasan total
- `todayTransactions`: Object transaksi hari ini
- `recentTransactions`: Array 10 transaksi terakhir

**Functions:**
- `loadData()`: Load dan kalkulasi semua data

### src/utils/database.js
Fungsi-fungsi untuk interaksi dengan AsyncStorage:

**Monthly Allowance:**
- `addMonthlyAllowance(data)`: Tambah uang saku
- `getMonthlyAllowances()`: Ambil semua uang saku

**Income:**
- `addIncome(data)`: Tambah pemasukan
- `getIncomes()`: Ambil semua pemasukan
- `deleteIncome(id)`: Hapus pemasukan

**Expense:**
- `addExpense(data)`: Tambah pengeluaran
- `getExpenses()`: Ambil semua pengeluaran
- `deleteExpense(id)`: Hapus pengeluaran

**Initialization:**
- `initDatabase()`: Inisialisasi database saat pertama kali

### src/utils/helpers.js
Helper functions untuk formatting:

- `formatCurrency(amount)`: Format angka ke Rupiah
- `formatDate(dateString)`: Format tanggal (15 Jan 2026)
- `formatDateTime(dateString)`: Format tanggal + waktu
- `getMonthYear(dateString)`: Format bulan tahun
- `isToday(dateString)`: Cek apakah tanggal hari ini
- `groupByDate(items)`: Group array berdasarkan tanggal

## 🔧 Dependencies

### Production Dependencies
```json
{
  "@react-native-async-storage/async-storage": "^2.2.0",
  "@react-navigation/bottom-tabs": "^7.8.11",
  "@react-navigation/native": "^7.1.24",
  "@react-navigation/native-stack": "^7.8.5",
  "expo": "~54.0.26",
  "expo-status-bar": "~3.0.8",
  "lucide-react-native": "^0.555.0",
  "react": "19.1.0",
  "react-native": "0.81.5",
  "react-native-safe-area-context": "^5.6.2",
  "react-native-screens": "^4.16.0",
  "react-native-svg": "^15.12.1"
}
```

### Penjelasan Dependencies

1. **@react-native-async-storage/async-storage**
   - Penyimpanan data lokal (offline database)
   - Key-value storage

2. **@react-navigation/***
   - Navigation library
   - Bottom tab navigation
   - Stack navigation

3. **expo**
   - Framework untuk React Native
   - Mempermudah development dan build

4. **lucide-react-native**
   - Icon library
   - Modern dan clean icons

5. **react-native-svg**
   - Dependency untuk lucide icons
   - Render SVG di React Native

6. **react-native-screens & safe-area-context**
   - Optimasi performa navigation
   - Handle safe area (notch, dll)

## 🎨 Styling Pattern

### StyleSheet Pattern
Setiap screen menggunakan `StyleSheet.create()` untuk performa optimal.

### Naming Convention
- `container`: Container utama
- `card`: Kartu/box
- `header`: Header section
- `title`: Judul
- `label`: Label text
- `amount`: Angka/jumlah
- `button`: Tombol
- `modal`: Modal/dialog
- `input`: Input field

### Color Palette
```javascript
{
  primary: '#059669',      // Hijau
  danger: '#DC2626',       // Merah
  background: '#F3F4F6',   // Abu-abu terang
  card: '#FFFFFF',         // Putih
  text: '#1F2937',         // Abu-abu gelap
  textLight: '#6B7280',    // Abu-abu
  border: '#E5E7EB'        // Border abu-abu
}
```

## 🔄 Data Flow

```
User Input
    ↓
Screen Component
    ↓
Database Function (utils/database.js)
    ↓
AsyncStorage
    ↓
Database Function (return data)
    ↓
Screen Component (update state)
    ↓
UI Update
```

## 📱 Screen Flow

```
App Start
    ↓
Initialize Database
    ↓
Navigation Container
    ↓
Bottom Tab Navigator
    ├── Home Screen (default)
    ├── Income Screen
    ├── Expense Screen
    └── Report Screen
```

## 🚀 Build Process

### Development
```bash
npm start          # Start Metro bundler
npm run android    # Run on Android
npm run ios        # Run on iOS
```

### Production
```bash
eas build --platform android    # Build APK/AAB
eas build --platform ios        # Build IPA
```

## 📝 Coding Standards

### React Hooks
- `useState`: State management
- `useCallback`: Memoize functions
- `useFocusEffect`: Load data saat screen focus

### Async/Await
Semua database operations menggunakan async/await untuk handling asynchronous operations.

### Error Handling
Try-catch blocks untuk semua database operations dengan Alert untuk user feedback.

### Component Structure
```javascript
// 1. Imports
// 2. Component function
// 3. State declarations
// 4. Functions
// 5. useEffect/useFocusEffect
// 6. Return JSX
// 7. StyleSheet
```

## 🔐 Data Security

- Data tersimpan lokal di perangkat
- Tidak ada transmisi data ke server
- AsyncStorage encrypted by OS
- No sensitive data exposure

## 📊 Performance Optimization

- Lazy loading untuk list panjang
- Memoization dengan useCallback
- Efficient re-rendering
- Optimized images
- Minimal dependencies
