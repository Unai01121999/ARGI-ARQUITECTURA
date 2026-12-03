@echo off
REM Arranca la web en http://localhost:3000 (Windows). Doble clic para ejecutar.
cd /d "%~dp0"
where node >nul 2>nul || (echo Falta Node.js. Instalalo desde https://nodejs.org ^(version LTS^) y vuelve a ejecutar. & pause & exit /b 1)
if not exist node_modules (echo Instalando dependencias, solo la primera vez... & call npm install || (pause & exit /b 1))
start "" http://localhost:3000
call npm run dev
pause
