@echo off
rem Builds cas-dashboard.zip (one folder up) that can be sent to someone else.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0pack.ps1"
pause
