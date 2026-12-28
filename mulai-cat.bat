@echo off
cd /d "%~dp0"
echo Menjalankan CAT CPNS Simulator di http://localhost:3001 ...
echo (Jangan tutup jendela ini selama website dipakai)
start "" /b cmd /c "timeout /t 2 /nobreak >nul & start http://localhost:3001"
node server/index.js
echo.
echo Server berhenti. Jika ada pesan error di atas, screenshot dan kirim ke chat ya.
pause
