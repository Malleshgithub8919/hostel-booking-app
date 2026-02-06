# 📱 Building Android APK for Hotel Booking App

## ✅ Prerequisites Completed
- ✅ Capacitor installed and configured
- ✅ Android platform added
- ✅ Web assets built and synced

## 🔧 Requirements to Build APK

### 1. Install Android Studio
Download and install **Android Studio** from:
https://developer.android.com/studio

**Important**: During installation, make sure to install:
- Android SDK
- Android SDK Platform
- Android Virtual Device (optional for testing)

### 2. Install Java Development Kit (JDK)
- Download **JDK 17** or later from:
  https://www.oracle.com/java/technologies/downloads/
- Or use OpenJDK: https://adoptium.net/

### 3. Set Environment Variables
Add these to your system environment variables:

**ANDROID_HOME**:
```
C:\Users\<YourUsername>\AppData\Local\Android\Sdk
```

**JAVA_HOME**:
```
C:\Program Files\Java\jdk-17
```

Add to **PATH**:
```
%ANDROID_HOME%\platform-tools
%ANDROID_HOME%\tools
%JAVA_HOME%\bin
```

---

## 🚀 Method 1: Build APK via Android Studio (Recommended)

### Step 1: Open Project in Android Studio
```bash
npx cap open android
```

This will open the Android project in Android Studio.

### Step 2: Build APK
1. In Android Studio menu: **Build → Build Bundle(s) / APK(s) → Build APK(s)**
2. Wait for the build to complete (may take 5-10 minutes first time)
3. Click **"locate"** in the notification popup
4. Your APK will be at: `android/app/build/outputs/apk/debug/app-debug.apk`

### Step 3: Install on Your Phone
1. Transfer the APK to your Android phone
2. Enable **"Install from Unknown Sources"** in phone settings
3. Tap the APK file to install

---

## 🚀 Method 2: Build APK via Command Line

### Prerequisites
Make sure Android Studio SDK is installed and environment variables are set.

### Build Debug APK
```bash
cd android
gradlew assembleDebug
```

The APK will be at: `android/app/build/outputs/apk/debug/app-debug.apk`

### Build Release APK (For Production)
```bash
cd android
gradlew assembleRelease
```

**Note**: Release APK requires signing with a keystore. See below for signing instructions.

---

## 🔐 Creating Signed Release APK (For Google Play Store)

### Step 1: Generate Keystore
```bash
keytool -genkey -v -keystore hotel-booking-app.keystore -alias hotel-app -keyalg RSA -keysize 2048 -validity 10000
```

Save this keystore file securely! You'll need it for all future updates.

### Step 2: Configure Signing in Android Studio
1. Open `android/app/build.gradle`
2. Add this above `android {`:

```gradle
def keystoreProperties = new Properties()
def keystorePropertiesFile = rootProject.file('key.properties')
if (keystorePropertiesFile.exists()) {
    keystoreProperties.load(new FileInputStream(keystorePropertiesFile))
}
```

3. Inside `android {` block, add:

```gradle
signingConfigs {
    release {
        keyAlias keystoreProperties['keyAlias']
        keyPassword keystoreProperties['keyPassword']
        storeFile keystoreProperties['storeFile'] ? file(keystoreProperties['storeFile']) : null
        storePassword keystoreProperties['storePassword']
    }
}
buildTypes {
    release {
        signingConfig signingConfigs.release
        minifyEnabled false
        proguardFiles getDefaultProguardFile('proguard-android.txt'), 'proguard-rules.pro'
    }
}
```

4. Create `android/key.properties`:

```properties
storePassword=your_keystore_password
keyPassword=your_key_password
keyAlias=hotel-app
storeFile=../hotel-booking-app.keystore
```

5. Build signed release:
```bash
cd android
gradlew assembleRelease
```

---

## 📝 Quick Build Commands Reference

### Update Web Changes
```bash
npm run build
npx cap sync
```

### Open in Android Studio
```bash
npx cap open android
```

### Build Debug APK (Command Line)
```bash
cd android
gradlew assembleDebug
```

### Build Release APK (Command Line)
```bash
cd android
gradlew assembleRelease
```

---

## 📂 APK Output Locations

**Debug APK** (for testing):
```
android/app/build/outputs/apk/debug/app-debug.apk
```

**Release APK** (for production):
```
android/app/build/outputs/apk/release/app-release.apk
```

---

## 🎯 Current Project Status

✅ **Capacitor configured**
✅ **Android platform added**
✅ **Web assets built and synced**

**Next Steps**:
1. Install Android Studio (if not already installed)
2. Set up environment variables
3. Open project: `npx cap open android`
4. Build APK in Android Studio

---

## 🐛 Troubleshooting

### Build Failing?
- Make sure Android Studio SDK is fully installed
- Check that ANDROID_HOME and JAVA_HOME are set correctly
- Run: `gradlew clean` then rebuild

### APK Not Installing?
- Enable "Install from Unknown Sources" on your Android device
- Make sure you're using a debug APK for testing

### White Screen in App?
- The app uses Firebase - make sure you have internet connection
- Check that Firebase Authentication and Firestore are enabled
- Review browser console in Android WebView

---

## 📱 App Info

**App Name**: Hotel Booking
**Package ID**: com.hotelapp.booking
**Build System**: Capacitor + Vite
**Platform**: Android

---

## 🌟 Publishing to Google Play Store

Once you have a signed release APK:

1. Create a developer account at https://play.google.com/console
2. Pay the one-time $25 registration fee
3. Create a new app
4. Fill in app details (description, screenshots, etc.)
5. Upload your signed APK
6. Complete the content rating questionnaire
7. Publish!

---

For any issues, refer to:
- Capacitor docs: https://capacitorjs.com/
- Android developer docs: https://developer.android.com/
