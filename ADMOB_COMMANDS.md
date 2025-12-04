# 🚀 AdMob Quick Commands

## Development

```bash
# Start development server
npm start

# Start with cache clear
npm start --clear

# Run on Android
npm run android

# Run on iOS
npm run ios
```

## Build Commands

```bash
# Build preview APK (for testing)
npx eas build --platform android --profile preview

# Build production AAB (for Play Store)
npx eas build --platform android --profile production

# Build with cache clear
npx eas build --platform android --profile production --clear-cache

# Build for iOS
npx eas build --platform ios --profile production
```

## EAS Commands

```bash
# Login to EAS
npx eas login

# Check build status
npx eas build:list

# View build details
npx eas build:view [BUILD_ID]

# Configure credentials
npx eas credentials

# Update EAS CLI
npm install -g eas-cli@latest
```

## Testing Commands

```bash
# Install dependencies
npm install

# Check for updates
npm outdated

# Update packages
npm update

# Audit security
npm audit

# Fix security issues
npm audit fix
```

## Troubleshooting Commands

```bash
# Clear Metro cache
npx expo start --clear

# Clear npm cache
npm cache clean --force

# Reinstall node_modules
rm -rf node_modules && npm install

# Clear EAS cache
npx eas build --platform android --clear-cache

# Reset Expo
npx expo start --reset-cache
```

## Git Commands

```bash
# Check status
git status

# Add all changes
git add .

# Commit with message
git commit -m "Add AdMob integration v1.2.0"

# Push to remote
git push origin main

# Create new branch
git checkout -b feature/admob

# View commit history
git log --oneline
```

## AdMob Verification

```bash
# Check if package installed
npm list react-native-google-mobile-ads

# View package info
npm info react-native-google-mobile-ads

# Check app.json config
cat app.json | grep googleMobileAdsAppId
```

## File Operations

```bash
# View AdMob config
cat src/config/admob.js

# View AdBanner component
cat src/components/AdBanner.js

# List all AdMob files
ls -la | grep -i admob

# Search for AdMob in code
grep -r "AdMob" src/
```

## Build Info

```bash
# Check EAS project
npx eas project:info

# View build configuration
cat eas.json

# View app configuration
cat app.json

# Check package version
cat package.json | grep version
```

## Quick Test Sequence

```bash
# 1. Install dependencies
npm install

# 2. Start development
npm start

# 3. Test on Android (in new terminal)
npm run android

# 4. Build preview (after testing)
npx eas build --platform android --profile preview

# 5. Build production (when ready)
npx eas build --platform android --profile production
```

## One-Liner Commands

```bash
# Full clean install
rm -rf node_modules package-lock.json && npm install

# Quick build preview
npx eas build -p android --profile preview --non-interactive

# Quick build production
npx eas build -p android --profile production --non-interactive

# Start and open Android
npm start & npm run android
```

## Environment Check

```bash
# Check Node version
node --version

# Check npm version
npm --version

# Check Expo CLI
npx expo --version

# Check EAS CLI
npx eas --version

# Check React Native version
npx react-native --version
```

## AdMob Console

```bash
# Open AdMob Console (copy-paste to browser)
echo "https://apps.admob.com/"

# Open Google Play Console
echo "https://play.google.com/console"

# Open EAS Dashboard
echo "https://expo.dev/accounts/jistis/projects/santri-finance"
```

## Useful Aliases (Optional)

Add to your `.bashrc` or `.zshrc`:

```bash
# Development
alias rn-start="npm start"
alias rn-android="npm run android"
alias rn-clear="npm start --clear"

# Build
alias eas-preview="npx eas build -p android --profile preview"
alias eas-prod="npx eas build -p android --profile production"
alias eas-status="npx eas build:list"

# Clean
alias rn-clean="rm -rf node_modules package-lock.json && npm install"
alias expo-clean="npx expo start --clear"
```

## Quick Reference

| Command | Description |
|---------|-------------|
| `npm start` | Start development server |
| `npm run android` | Run on Android |
| `npx eas build -p android --profile preview` | Build preview APK |
| `npx eas build -p android --profile production` | Build production AAB |
| `npm start --clear` | Clear cache and start |
| `npx eas build:list` | View build history |

## Emergency Commands

```bash
# If Metro won't start
killall node && npm start

# If build fails
npx eas build --platform android --clear-cache

# If dependencies broken
rm -rf node_modules package-lock.json && npm install

# If Expo cache issues
npx expo start --clear --reset-cache
```

## Monitoring Commands

```bash
# Watch Metro logs
npm start -- --verbose

# Watch build logs
npx eas build:view [BUILD_ID] --logs

# Check app size
du -sh node_modules/

# Check disk space
df -h
```

---

**Tip**: Bookmark this file for quick reference! 📌
