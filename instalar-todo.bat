@echo off
echo Instalando dependencias del Backend...
cd backend
call npm install
echo.
echo Instalando dependencias del Frontend...
cd ..\frontend
call npm install
echo.
echo Instalacion completada. Ya puedes ejecutar iniciar-todo.bat
pause
