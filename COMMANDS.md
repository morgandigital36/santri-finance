# 🚀 Quick Commands Reference

Daftar perintah yang sering digunakan untuk Santri Finance.

## 📦 Installation

```bash
# Install dependencies
npm install

# Install EAS CLI (global)
npm install -g eas-cli
```

## 🏃 Development

```bash
# Start Metro bundler
npm start

# Start dengan clear cache
npm run clear

# Start Android
npm run android

# Start iOS (Mac only)
npm run ios

# Start Web
npm run web

# Start dengan tunnel mode
npx expo start --tunnel
```

## 🔨 Build (EAS)

```bash
# Login ke EAS (pertama kali)
eas login

# Build preview APK (testing)
eas build --platform android --profile preview

# Build production APK (release)
eas build --platform android --profile production

# Build development (debug)
eas build --platform android --profile development

# Build dengan clear cache
eas build --platform android --profile production --clear-cache

# Build lokal (perlu Android SDK)
eas build --platform android --local
```

## 📊 Build Management

```bash
# Lihat daftar builds
eas build:list

# Lihat detail build tertentu
eas build:view [BUILD_ID]

# Cancel build yang sedang berjalan
eas build:cancel

# Configure build
eas build:configure
```

## 🔐 Credentials

```bash
# Manage credentials
eas credentials

# Download keystore
eas credentials --platform android
```

## 📱 Submit (Google Play Store)

```bash
# Submit ke Play Store
eas submit --platform android

# Submit dengan file tertentu
eas submit --platform android --path ./app-release.aab
```

## 🧹 Maintenance

```bash
# Clear Metro cache
npx expo start --clear

# Clear npm cache
npm cache clean --force

# Remove node_modules dan reinstall
rmdir /s /q node_modules
del package-lock.json
npm install

# Clear Expo cache
rmdir /s /q .expo
```

## 🔍 Diagnostics

```bash
# Check project health
npx expo-doctor

# Check and fix dependencies
npx expo install --check

# Verify EAS configuration
eas config

# Check Expo version
npx expo --version

# Check EAS CLI version
eas --version

# Check Node version
node --version

# Check npm version
npm --version
```

## 📝 Project Info

```bash
# Show project info
eas project:info

# Show account info
eas whoami

# Logout
eas logout
```

## 🐛 Debugging

```bash
# Start with verbose logging
npx expo start --verbose

# Start with dev client
npx expo start --dev-client

# Start without dev tools
npx expo start --no-dev

# Start with specific port
npx expo start --port 8081
```

## 📦 Package Management

```bash
# Update Expo SDK
npx expo upgrade

# Install specific package
npx expo install [package-name]

# Update all packages
npm update

# Check outdated packages
npm outdated

# Audit security
npm audit

# Fix security issues
npm audit fix
```

## 🔄 Git Commands

```bash
# Initialize git (jika belum)
git init

# Add all files
git add .

# Commit
git commit -m "Your message"

# Push to remote
git push origin main

# Pull from remote
git pull origin main

# Check status
git status

# View log
git log --oneline
```

## 📊 Useful Combinations

### Fresh Start
```bash
rmdir /s /q node_modules .expo
del package-lock.json
npm install
npm start --clear
```

### Quick Build & Test
```bash
eas build -p android --profile preview
# Wait for build to complete
# Download APK and test
```

### Production Release
```bash
# Update version in app.json
eas build -p android --profile production
# Download APK
# Distribute to users
```

### Troubleshoot Build Issues
```bash
eas build -p android --profile preview --clear-cache
```

## 🎯 Common Workflows

### Daily Development
```bash
npm start
# Scan QR code with Expo Go
# Make changes
# Hot reload automatically
```

### Testing New Features
```bash
# Make changes
npm start --clear
# Test in Expo Go
```

### Release New Version
```bash
# 1. Update version in app.json
# 2. Test thoroughly
npm start
# 3. Build production
eas build -p android --profile production
# 4. Download and distribute APK
```

### Fix Bug in Production
```bash
# 1. Fix bug
# 2. Test
npm start
# 3. Build new version
eas build -p android --profile production
# 4. Distribute updated APK
```

## 💡 Tips

### Speed Up Development
- Use `--tunnel` if local network is slow
- Use `--clear` only when necessary
- Keep Metro bundler running

### Speed Up Builds
- Use `preview` profile for testing
- Cache is your friend (don't clear unless needed)
- Build during off-peak hours

### Save Time
- Bookmark Expo dashboard: https://expo.dev/accounts/jistis/projects/santri-finance
- Use aliases for common commands
- Keep EAS CLI updated

## 🔗 Quick Links

- **Project Dashboard**: https://expo.dev/accounts/jistis/projects/santri-finance
- **Builds**: https://expo.dev/accounts/jistis/projects/santri-finance/builds
- **Expo Docs**: https://docs.expo.dev/
- **EAS Build Docs**: https://docs.expo.dev/build/introduction/

## 📞 Help Commands

```bash
# Expo help
npx expo --help

# EAS help
eas --help

# Build help
eas build --help

# Submit help
eas submit --help
```

---

**Pro Tip**: Bookmark this file untuk referensi cepat! 🔖
