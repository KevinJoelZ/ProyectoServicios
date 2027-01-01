@echo off
echo Deteniendo procesos anteriores...
taskkill /F /IM node.exe >nul 2>&1
timeout /t 2 /nobreak
echo Iniciando Backend en puerto 4000...
start "Backend" cmd /k "cd backend && npm run start:dev"
timeout /t 10 /nobreak
echo Iniciando Frontend en puerto 3000...
start "Frontend" cmd /k "cd frontend && npm run dev"
timeout /t 10 /nobreak
echo Abriendo navegador en landing page...
start http://localhost:3000/landing
echo ========================================
echo Backend: http://localhost:4000
echo Frontend: http://localhost:3000
echo Landing Page: http://localhost:3000/landing
echo ========================================
echo Servicios iniciados correctamente
pause 
