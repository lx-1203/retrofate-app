@echo off
setlocal EnableExtensions
cd /d "%~dp0"
title RetroFate ARG Launcher

echo ============================================
echo   RetroFate - ARG Game Launcher
echo ============================================
echo.
echo   Starting local server...
echo   Browser will open automatically.
echo   Close this window to stop the server.
echo.
echo ============================================

REM ---- Config ----
set "SERVE_PORT=3001"
set "GAME_URL=http://localhost:%SERVE_PORT%/arg-web/index.html"

REM ---- Dependency check: Python ----
where python >nul 2>nul
if not errorlevel 1 goto PYTHON_OK

where npx >nul 2>nul
if not errorlevel 1 goto NPX_OK

echo [ERROR] Neither Python nor Node.js found.
echo         Install Python 3 from https://www.python.org
echo         or Node.js from https://nodejs.org
echo.
goto END

:PYTHON_OK

REM ---- Create desktop shortcut (first run only) ----
set "SHORTCUT_NAME=RetroFate ARG"
for /f "delims=" %%D in ('powershell -NoProfile -Command "[Environment]::GetFolderPath('Desktop')"') do set "DESKTOP_DIR=%%D"
set "SHORTCUT_PATH=%DESKTOP_DIR%\%SHORTCUT_NAME%.lnk"
if not exist "%SHORTCUT_PATH%" (
    echo [INFO] Creating desktop shortcut...
    powershell -NoProfile -Command "$desk = [Environment]::GetFolderPath('Desktop'); $ws = New-Object -ComObject WScript.Shell; $s = $ws.CreateShortcut($desk + '\%SHORTCUT_NAME%.lnk'); $s.TargetPath = '%~dp0start.bat'; $s.WorkingDirectory = '%~dp0'; $s.Save()"
    echo [OK] Shortcut created: %SHORTCUT_NAME%
    echo.
)

REM ---- Check if port is already in use ----
netstat -ano | findstr ":%SERVE_PORT% " | findstr "LISTENING" >nul 2>nul
if not errorlevel 1 (
    echo [WARN] Port %SERVE_PORT% is already in use.
    echo        Trying to open browser anyway...
    start "" "%GAME_URL%"
    goto END
)

REM ---- Auto-open browser after server is ready ----
start "" /b powershell -NoProfile -WindowStyle Hidden -Command "Start-Sleep -Seconds 2; Start-Process '%GAME_URL%'"

REM ---- Start Python HTTP server ----
echo [INFO] Server starting on http://localhost:%SERVE_PORT%
echo [INFO] Game URL: %GAME_URL%
echo.
echo ============================================
echo   Server is running. Do not close this window.
echo   Press Ctrl+C to stop.
echo ============================================
echo.
python -m http.server %SERVE_PORT%
goto END

:NPX_OK

REM ---- Fallback: npx http-server ----
set "SHORTCUT_NAME=RetroFate ARG"
for /f "delims=" %%D in ('powershell -NoProfile -Command "[Environment]::GetFolderPath('Desktop')"') do set "DESKTOP_DIR=%%D"
set "SHORTCUT_PATH=%DESKTOP_DIR%\%SHORTCUT_NAME%.lnk"
if not exist "%SHORTCUT_PATH%" (
    echo [INFO] Creating desktop shortcut...
    powershell -NoProfile -Command "$desk = [Environment]::GetFolderPath('Desktop'); $ws = New-Object -ComObject WScript.Shell; $s = $ws.CreateShortcut($desk + '\%SHORTCUT_NAME%.lnk'); $s.TargetPath = '%~dp0start.bat'; $s.WorkingDirectory = '%~dp0'; $s.Save()"
    echo [OK] Shortcut created: %SHORTCUT_NAME%
    echo.
)

start "" /b powershell -NoProfile -WindowStyle Hidden -Command "Start-Sleep -Seconds 3; Start-Process '%GAME_URL%'"

echo [INFO] Server starting on http://localhost:%SERVE_PORT% (via npx)
echo [INFO] Game URL: %GAME_URL%
echo.
echo ============================================
echo   Server is running. Do not close this window.
echo   Press Ctrl+C to stop.
echo ============================================
echo.
npx http-server -p %SERVE_PORT% -c-1
goto END

:END
echo.
echo Server stopped.
pause
