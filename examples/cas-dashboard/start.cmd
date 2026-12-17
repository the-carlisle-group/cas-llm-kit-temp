@echo off
rem Starts CAS Lite and opens it in the default browser.
rem Node.js always comes from .\runtime\node.exe. Any other copy on the machine (PATH, developer folders) is ignored on purpose.
rem If it is missing, get-node.ps1 downloads Node.js v22.17.1 into .\runtime (checked against a SHA-256 pinned in get-node.ps1).
setlocal
set OPEN_BROWSER=1
set "NODE=%~dp0runtime\node.exe"

if exist "%NODE%" goto run

echo Node.js was not found in the runtime folder. Downloading it...
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0get-node.ps1"
if exist "%NODE%" goto run

echo.
echo Could not download Node.js. Check the internet connection, then run start.cmd again.
pause
exit /b 1

:run
"%NODE%" "%~dp0server.js"
pause
