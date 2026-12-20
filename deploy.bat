@echo off
setlocal enabledelayedexpansion
cd /d "%~dp0"

echo ==========================================
echo   Deploy automatizado - SSNK Gym Rutinas
echo ==========================================
echo.

echo [*] Desplegando a https://ssnk-gym-rutinas.pages.dev/ ...
call npx --yes wrangler@latest pages deploy "%CD%" --project-name ssnk-gym-rutinas --branch master

if errorlevel 1 (
    echo.
    echo [ERROR] Fallo el despliegue. Ejecuta: npx wrangler login
    pause
    exit /b 1
)

echo.
echo [OK] Desplegado correctamente en https://ssnk-gym-rutinas.pages.dev/
echo [OK] Ruta: "https://ssnk-gym-rutinas.pages.dev/?plan=3x&dia=dia1&rutina=r1"
pause
endlocal