@echo off
echo.
echo ========================================
echo  Hotel Booking App - APK Builder
echo ========================================
echo.

echo Step 1: Building web assets...
call npm run build
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Failed to build web assets
    pause
    exit /b 1
)

echo.
echo Step 2: Syncing with Capacitor...
call npx cap sync
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Failed to sync with Capacitor
    pause
    exit /b 1
)

echo.
echo Step 3: Opening Android Studio...
echo.
echo Next steps in Android Studio:
echo 1. Wait for Gradle sync to complete
echo 2. Go to Build ^> Build Bundle(s) / APK(s) ^> Build APK(s)
echo 3. Wait for build to complete
echo 4. Click "locate" to find your APK
echo.

call npx cap open android

echo.
echo ========================================
echo Script completed!
echo ========================================
pause
