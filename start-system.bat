@echo off
echo ========================================
echo Blood & Organ Donation System Startup
echo ========================================
echo.

echo Starting Backend Server...
start "Backend Server" cmd /k "cd /d %~dp0 && uvicorn backend.app.main:app --reload"

echo Waiting 5 seconds for backend to start...
timeout /t 5 /nobreak > nul

echo Starting Frontend Server...
start "Frontend Server" cmd /k "cd /d %~dp0frontend && npm start"

echo.
echo ========================================
echo System Starting Up!
echo ========================================
echo.
echo Backend will be available at: http://localhost:8000
echo Frontend will be available at: http://localhost:3000 (or next available port)
echo API Documentation: http://localhost:8000/docs
echo.
echo Both servers will open in separate windows.
echo Close those windows to stop the servers.
echo.
pause