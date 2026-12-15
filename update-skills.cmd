@echo off
setlocal
rem Updates the CAS skills in %USERPROFILE%\.copilot\skills (all projects) from the cas-llm-kit repo.
rem Double-click to download the latest from GitHub, or run:
rem   update-skills.cmd "C:\path\to\cas-llm-kit"   to use a local copy of the repo instead.
rem Each skill folder is deleted first, so files removed in a newer version do not stay behind.

set "REPO_ZIP=https://github.com/the-carlisle-group/cas-llm-kit/archive/refs/heads/main.zip"
set "DEST=%USERPROFILE%\.copilot\skills"
set "WORK=%TEMP%\cas-llm-kit-update"
set "SRC=%~1"
set "FAIL=0"

if not "%SRC%"=="" goto have_src

if exist "%WORK%" rmdir /S /Q "%WORK%"
mkdir "%WORK%"
echo Downloading the latest CAS skills from GitHub...
powershell -NoProfile -ExecutionPolicy Bypass -Command "$ErrorActionPreference='Stop'; $ProgressPreference='SilentlyContinue'; [Net.ServicePointManager]::SecurityProtocol=[Net.SecurityProtocolType]::Tls12; Invoke-WebRequest -UseBasicParsing -Uri '%REPO_ZIP%' -OutFile '%WORK%\kit.zip'; Expand-Archive -Path '%WORK%\kit.zip' -DestinationPath '%WORK%\x' -Force"
if errorlevel 1 goto download_failed
for /D %%D in ("%WORK%\x\*") do set "SRC=%%D"

:have_src
if not exist "%SRC%\skill\cas-language\SKILL.md" goto bad_source

if not exist "%DEST%" mkdir "%DEST%"
for %%S in (cas-language cas-column-stats cas-report) do call :copy_skill %%S

if exist "%WORK%" rmdir /S /Q "%WORK%"
echo.
if "%FAIL%"=="1" goto done_failed
echo Done. Skills are in %DEST%
echo Start a new chat in VS Code, or run Developer: Reload Window.
goto end

:copy_skill
if not exist "%SRC%\skill\%1\SKILL.md" (
  echo Not found in the source, skipped: %1
  exit /b 0
)
if exist "%DEST%\%1" rmdir /S /Q "%DEST%\%1"
xcopy /E /I /Y /Q "%SRC%\skill\%1" "%DEST%\%1" >nul
if errorlevel 1 (
  echo FAILED to copy %1
  set "FAIL=1"
  exit /b 1
)
echo Updated %1
exit /b 0

:download_failed
echo.
echo The download failed. Check your internet connection, or download the repo
echo yourself and run: update-skills.cmd "C:\path\to\cas-llm-kit"
set "FAIL=1"
goto end

:bad_source
echo.
echo Could not find skill\cas-language\SKILL.md in: %SRC%
set "FAIL=1"
goto end

:done_failed
echo Finished with errors. See the messages above.

:end
if not defined NOPAUSE pause
endlocal & exit /b %FAIL%
