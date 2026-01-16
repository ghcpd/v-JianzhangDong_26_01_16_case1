@echo off
REM ============================================
REM BOOK COLLECTION DASHBOARD - STARTUP SCRIPT
REM ============================================
REM 
REM This script starts the development server and
REM automatically opens the application in your default browser.
REM
REM Requirements:
REM - Node.js (v16 or higher) must be installed
REM - npm must be available in PATH
REM
REM Usage:
REM - Double-click this file or run from command prompt
REM ============================================

echo.
echo ========================================
echo   Book Collection Dashboard
echo   Starting development server...
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed or not in PATH.
    echo Please install Node.js from https://nodejs.org/
    echo.
    pause
    exit /b 1
)

REM Display Node.js version
echo [INFO] Node.js version:
node --version
echo.

REM Check if npm is installed
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] npm is not installed or not in PATH.
    echo Please install Node.js from https://nodejs.org/
    echo.
    pause
    exit /b 1
)

REM Check if node_modules exists, if not run npm install
if not exist "node_modules" (
    echo [INFO] Installing dependencies...
    echo This may take a few minutes on first run.
    echo.
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo [ERROR] Failed to install dependencies.
        echo Please check your internet connection and try again.
        echo.
        pause
        exit /b 1
    )
    echo.
    echo [SUCCESS] Dependencies installed successfully!
    echo.
)

REM Start the development server
echo [INFO] Starting development server...
echo [INFO] The application will open in your default browser.
echo [INFO] Press Ctrl+C to stop the server.
echo.
echo ========================================
echo   Application URL: http://localhost:3000
echo ========================================
echo.

REM Set the browser environment variable to open automatically
set BROWSER=true

REM Start the React development server
call npm start
