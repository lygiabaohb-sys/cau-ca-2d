@echo off
cd /d "%~dp0"
where git >nul 2>nul
if %errorlevel% neq 0 (
  echo [!] Chua cai Git. Dang cai Git bang winget...
  winget install --id Git.Git -e --source winget
  echo [!] Cai xong Git, hay mo lai cua so terminal moi roi chay lai file nay!
  pause
  exit /b 1
)
if not exist ".git" (
  git init
  git branch -M main
)
git remote remove origin 2>nul
git remote add origin https://github.com/lygiabaohb-sys/cau-ca-2d.git
git add .
git commit -m "Release: Can Thu Mien Que 2D Mobile + Capacitor Android APK/AAB CI"
git push -u origin main
pause
