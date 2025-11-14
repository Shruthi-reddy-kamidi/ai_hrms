@echo off
echo Stopping existing server...
taskkill /f /im node.exe 2>nul
timeout /t 2 /nobreak >nul

echo Starting server...
cd backend
start "HRMS Server" cmd /k "npm start"

echo Server restart initiated!
pause