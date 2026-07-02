@echo off
REM Start the frontend and Laravel backend together.
cd /d %~dp0
echo Starting Vite frontend and Laravel server...
call npm run dev:full
pause
