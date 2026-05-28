@echo off
title MindTrack - subir tudo
echo.
echo === MindTrack ===
echo.
echo 1) Abra OUTRO terminal e rode o backend:
echo    cd mindtrack-backend\mindtrack-backend
echo    start-api.bat
echo.
echo 2) Este script sobe o frontend (Chrome).
echo.
pause
cd /d "%~dp0"
set PATH=C:\Program Files\nodejs;%PATH%
call npx expo start --web
