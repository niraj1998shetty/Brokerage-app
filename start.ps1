#!/usr/bin/env pwsh

Write-Host "================================================" -ForegroundColor Cyan
Write-Host "  My-Brokerage Application - Startup Script  " -ForegroundColor Cyan
Write-Host "================================================" -ForegroundColor Cyan
Write-Host ""

$choice = Read-Host "What would you like to start? (1=Backend, 2=Frontend, 3=Both, 4=Exit)"

switch($choice) {
    "1" {
        Write-Host "Starting Backend Server..." -ForegroundColor Green
        Write-Host "Backend will run on: http://localhost:5000" -ForegroundColor Yellow
        Write-Host ""
        Write-Host "Demo Credentials:" -ForegroundColor Yellow
        Write-Host "  Admin: 9999999999 / admin123"
        Write-Host "  Vendor: 9876543210 / vendor123"
        Write-Host ""
        Set-Location "$PSScriptRoot\brokerage-backend"
        npm start
    }
    "2" {
        Write-Host "Starting Frontend Server..." -ForegroundColor Green
        Write-Host "Frontend will run on: http://localhost:5173" -ForegroundColor Yellow
        Write-Host ""
        Set-Location "$PSScriptRoot\my-brokerage-client"
        npm run dev
    }
    "3" {
        Write-Host "Starting both Backend and Frontend..." -ForegroundColor Green
        Write-Host ""
        
        # Start backend in new window
        Write-Host "Starting Backend on port 5000..." -ForegroundColor Green
        Start-Process powershell -ArgumentList "-NoExit -Command `"cd '$PSScriptRoot\brokerage-backend'; npm start`"" -WindowStyle Normal
        
        Start-Sleep -Seconds 3
        
        # Start frontend in new window
        Write-Host "Starting Frontend on port 5173..." -ForegroundColor Green
        Start-Process powershell -ArgumentList "-NoExit -Command `"cd '$PSScriptRoot\my-brokerage-client'; npm run dev`"" -WindowStyle Normal
        
        Write-Host ""
        Write-Host "Both servers started in separate windows!" -ForegroundColor Green
        Write-Host "Backend: http://localhost:5000" -ForegroundColor Yellow
        Write-Host "Frontend: http://localhost:5173" -ForegroundColor Yellow
        Write-Host ""
        Read-Host "Press Enter to continue..."
    }
    "4" {
        Write-Host "Exiting..." -ForegroundColor Yellow
        exit
    }
    default {
        Write-Host "Invalid choice. Please run the script again." -ForegroundColor Red
    }
}
