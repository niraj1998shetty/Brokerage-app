@echo off
cd /d "%~dp0brokerage-backend"
echo Starting backend server on http://localhost:5000
echo.
echo Demo Credentials:
echo Admin: 9999999999 / admin123
echo Vendor: 9876543210 / vendor123
echo.
npm start
pause
