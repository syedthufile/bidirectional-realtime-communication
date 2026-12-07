@echo off
start cmd /k "cd backend && python app.py"
timeout /t 3 >nul
start cmd /k "cd frontend && npm run dev"