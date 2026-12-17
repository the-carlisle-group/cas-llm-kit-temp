@echo off
rem Kills every process listening on the dashboard port (default 8765, or set PORT) and on the
rem debug ports used by cdp-check.js and layout-check.js (9333, 9334), then starts the dashboard again.
rem Run it whenever the server is stuck, or to pick up changes to server.js.
setlocal
if "%PORT%"=="" set PORT=8765
for %%q in (%PORT% 9333 9334) do (
  for /f "tokens=5" %%p in ('netstat -ano ^| findstr /r /c:":%%q .*LISTENING"') do (
    echo Port %%q: stopping PID %%p
    taskkill /F /T /PID %%p >nul 2>nul
  )
)
timeout /t 1 /nobreak >nul
call "%~dp0start.cmd"
