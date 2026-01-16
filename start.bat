@echo off
setlocal
cd /d "%~dp0"

if not exist node_modules (
  echo Installing dependencies (first run)...
  call npm install
)

echo Launching dev server and opening your browser...
call npm run dev -- --host --open

endlocal
