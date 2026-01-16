@echo off
REM ===================================================================
REM Book Collection Dashboard - Windows Startup Script
REM ===================================================================
REM 
REM This script will:
REM 1. Check if Node.js is installed
REM 2. Install dependencies if needed (npm install)
REM 3. Start the development server (npm start)
REM 4. Automatically open the application in your default browser
REM
REM Usage: Simply double-click this file or run "start.bat" in terminal
REM ===================================================================

echo.
echo ========================================
echo  Book Collection Dashboard
echo  Starting Application...
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed!
    echo.
    echo Please install Node.js from: https://nodejs.org/
    echo Download the LTS version and run the installer.
    echo.
    pause
    exit /b 1
)

REM Display Node.js version
echo [INFO] Node.js version:
node --version
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo [INFO] Dependencies not found. Installing packages...
    echo This may take a few minutes on first run...
    echo.
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo.
        echo [ERROR] Failed to install dependencies!
        echo Please check your internet connection and try again.
        pause
        exit /b 1
    )
    echo.
    echo [SUCCESS] Dependencies installed successfully!
    echo.
) else (
    echo [INFO] Dependencies already installed.
    echo.
)

REM Start the development server
echo ========================================
echo  Starting Development Server...
echo ========================================
echo.
echo The application will open automatically in your browser.
echo If it doesn't, navigate to: http://localhost:3000
echo.
echo Press Ctrl+C to stop the server when done.
echo.

call npm start

pause
