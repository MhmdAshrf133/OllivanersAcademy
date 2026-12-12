@echo off
echo ========================================
echo     Ollivander's Academy Bot
echo ========================================
echo.
echo جاري التحقق من البيئة...
echo.

REM Check if node is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ Node.js غير مثبت!
    echo قم بتثبيت Node.js من: https://nodejs.org/
    pause
    exit /b 1
)

REM Check if .env exists
if not exist .env (
    echo ❌ ملف .env غير موجود!
    echo قم بنسخ .env.example إلى .env وتعديله
    echo.
    echo أمر سريع:
    echo copy .env.example .env
    echo.
    pause
    exit /b 1
)

echo ✅ البيئة جاهزة!
echo.
echo اختر ما تريد فعله:
echo [1] تشغيل البوت
echo [2] اختبار قاعدة البيانات
echo [3] تحويل كلمة مرور
echo [4] إلغاء
echo.

set /p choice="اختر رقم (1-4): "

if "%choice%"=="1" (
    echo.
    echo 🚀 جاري تشغيل البوت...
    echo.
    node index.js
) else if "%choice%"=="2" (
    echo.
    echo 🔍 جاري اختبار قاعدة البيانات...
    echo.
    node test-db.js
    pause
) else if "%choice%"=="3" (
    echo.
    node encode-password.js
    pause
) else (
    echo إلغاء...
    exit /b 0
)

pause
