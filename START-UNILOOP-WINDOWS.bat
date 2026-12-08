@echo off
setlocal
cd /d "%~dp0"
echo ==========================================
echo   UNILOOP - Google AI Studio React project
echo ==========================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo ERROR: Node.js is not installed or not on PATH.
  echo Install Node.js 22 LTS, then reopen this folder.
  pause
  exit /b 1
)

where npm >nul 2>nul
if errorlevel 1 (
  echo ERROR: npm was not found. Reinstall Node.js with npm included.
  pause
  exit /b 1
)

node --version
npm --version
echo.

if not exist "node_modules\vite" (
  echo Installing project dependencies. This requires internet access...
  call npm install
  if errorlevel 1 (
    echo.
    echo Dependency installation failed. Check your internet connection and try:
    echo npm install
    pause
    exit /b 1
  )
)

echo.
echo Starting UNILOOP on the Vite development server...
echo Open the localhost address printed below.
echo Press Ctrl+C in this window to stop the server.
echo.
call npm run dev
pause
