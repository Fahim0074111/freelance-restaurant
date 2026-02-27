@echo off
REM Setup and run the Luxury House backend
REM This script assumes Node.js is already installed

echo =========================================
echo Luxury House Backend Setup
echo =========================================

cd /d "C:\Users\fahim\Desktop\my webiii"

echo.
echo Checking if Node.js is installed...
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Node.js is not installed!
    echo Please download and install Node.js from https://nodejs.org (LTS version)
    echo After installation, run this script again.
    pause
    exit /b 1
)

echo Node.js is installed!
node --version
npm --version

echo.
echo Installing dependencies...
call npm install

echo.
echo =========================================
echo Setup complete! Starting server...
echo =========================================
echo.
echo The server is now running on http://localhost:3000
echo Open your browser and navigate to http://localhost:3000
echo.
echo Press Ctrl+C to stop the server.
echo.

call npm start
