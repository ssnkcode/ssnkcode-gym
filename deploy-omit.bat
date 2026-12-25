@echo off
setlocal
cd /d "%~dp0"
set "DEST=%TEMP%\ssnk-deploy"
if exist "%DEST%" rmdir /s /q "%DEST%"
robocopy "%CD%" "%DEST%" /E /XD qr-clone texto-rutinas deje .git node_modules .wrangler dist >nul
call npx --yes wrangler@latest pages deploy "%DEST%" --project-name ssnk-gym-rutinas --branch main --commit-dirty=true
pause
endlocal