@echo off
setlocal DisableDelayedExpansion
rem Double-click for GitHub main, or run update-skills.cmd "C:\path\to\repo".
rem CAS_KIT_REPO overrides owner/repo. Set NOPAUSE=1 for unattended use.
if not defined CAS_KIT_REPO set "CAS_KIT_REPO=the-carlisle-group/cas-llm-kit-temp"
set "CAS_KIT_SOURCE=%~f1"
set "CAS_KIT_SELF=%~f0"
set "ERRORLEVEL="
powershell.exe -NoProfile -NonInteractive -Command "$ErrorActionPreference='Stop'; $text=[IO.File]::ReadAllText($env:CAS_KIT_SELF); & ([scriptblock]::Create(($text -split '(?m)^:PowerShell\r?$',2)[1]))"
set "rc=%errorlevel%"
if not defined NOPAUSE pause
exit /b %rc%

:PowerShell
$ProgressPreference = 'SilentlyContinue'
$names = 'cas-language','cas-column-stats','cas-report'
$base = Join-Path $env:USERPROFILE '.copilot'
$dest = Join-Path $base 'skills'
# Keep the work tree outside skill discovery, on the same volume for renames.
$work = Join-Path $base ('cas-update-' + [guid]::NewGuid().ToString('N'))
$stage = Join-Path $work 'new'
$backup = Join-Path $work 'old'

function Get-KitSource {
  if ($env:CAS_KIT_SOURCE) { return $env:CAS_KIT_SOURCE }
  $repo = $env:CAS_KIT_REPO
  if ($repo -notmatch '^[a-z0-9_-][a-z0-9_.-]*/[a-z0-9_-][a-z0-9_.-]*$') {
    throw 'CAS_KIT_REPO must be owner/repository.'
  }
  $url = "https://github.com/$repo/archive/refs/heads/main.zip"
  Write-Host "Downloading $url"
  [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
  Invoke-WebRequest -UseBasicParsing -Uri $url -OutFile "$work\kit.zip"
  Add-Type -AssemblyName System.IO.Compression.FileSystem
  [IO.Compression.ZipFile]::ExtractToDirectory("$work\kit.zip", "$work\repo")
  $roots = @(Get-ChildItem -LiteralPath "$work\repo" -Directory -Force)
  if ($roots.Count -ne 1) { throw 'Expected one repository in the archive.' }
  return $roots[0].FullName
}

function Read-RequiredFile($path) {
  $text = [IO.File]::ReadAllText($path)
  if ([string]::IsNullOrWhiteSpace($text)) { throw "Empty file: $path" }
  return $text
}

function Get-SkillVersion($name) {
  $dir = "$stage\$name"
  $parts = (Read-RequiredFile "$dir\SKILL.md") -split '(?m)^---[ \t]*\r?$', 3
  if ($parts.Count -ne 3 -or $parts[0].Trim() -or $parts[1] -cnotmatch "(?m)^name:[ \t]+$name[ \t]*\r?$") {
    throw "Invalid SKILL.md header for $name"
  }
  $markers = [regex]::Matches($parts[2], '(?m)^[ \t]*Kit version:[ \t]*([^\r\n]*)')
  if ($markers.Count -ne 1 -or !$markers[0].Groups[1].Value.Trim()) {
    throw "Expected one nonblank Kit version: line in $name/SKILL.md"
  }
  $instructions = 'expressions','scripting','debugging','column-stats','report','report-templates','automation-listener'
  if ($name -ne 'cas-language') { $instructions += 'rules' }
  foreach ($item in $instructions) {
    $null = Read-RequiredFile "$dir\instructions\$item.md"
  }
  foreach ($item in 'CAS_Expression_Language_Guide_for_LLMs','function-catalog','scripting-object-catalog') {
    $null = Read-RequiredFile "$dir\references\$item.md"
  }
  foreach ($section in 'HelpTopics','KB','Scripting','UserFunctions') {
    $path = "$dir\references\Content\$section"
    $pages = [IO.Directory]::GetFiles($path, '*.md', 'AllDirectories')
    if (!$pages.Length) { throw "No help pages in $path" }
    foreach ($page in $pages) { $null = Read-RequiredFile $page }
  }
  return $markers[0].Groups[1].Value.Trim()
}

$keep = $false
$lock = $null
try {
  $null = [IO.Directory]::CreateDirectory($base)
  # The exclusive handle, not file existence, identifies an active installer.
  $lock = [IO.File]::Open("$base\cas-update.lock", 'OpenOrCreate', 'Write', 'None')
  $null = [IO.Directory]::CreateDirectory($stage)
  $null = [IO.Directory]::CreateDirectory($backup)
  $source = Get-KitSource
  $version = $null
  foreach ($name in $names) {
    Write-Host "Staging and checking $name"
    Copy-Item -LiteralPath "$source\skill\$name" -Destination $stage -Recurse -Force
    $current = Get-SkillVersion $name
    if ($version -and $version -cne $current) { throw "Mixed kit versions: $version and $current ($name)" }
    $version = $current
  }

  $null = [IO.Directory]::CreateDirectory($dest)
  # Record only completed renames. Undo in reverse, including first installs.
  $undo = [Collections.Stack]::new()
  $committed = $false
  try {
    foreach ($name in $names) {
      $live = "$dest\$name"
      if ([IO.Directory]::Exists($live)) {
        [IO.Directory]::Move($live, "$backup\$name")
        $undo.Push(@("$backup\$name", $live))
      }
      [IO.Directory]::Move("$stage\$name", $live)
      $undo.Push(@($live, "$stage\$name"))
    }
    $committed = $true
  } finally {
    if (!$committed) {
      $keep = $true
      Write-Warning 'Install failed. Rolling back.'
      $failed = $false
      while ($undo.Count) {
        $move = $undo.Pop()
        try { [IO.Directory]::Move($move[0], $move[1]) }
        catch {
          $failed = $true
          Write-Warning "Could not restore $($move[1]): $_"
        }
      }
      if ($failed) { throw "Rollback incomplete. Recovery files retained in $work" }
      $keep = $false
    }
  }
  Write-Host "Installed Kit version: $version in $dest"
  Write-Host 'Start a new chat in VS Code, or run Developer: Reload Window.'
} finally {
  if ($lock) {
    try {
      if (!$keep -and [IO.Directory]::Exists($work)) {
        Remove-Item -LiteralPath $work -Force -Recurse
      }
    } finally { $lock.Dispose() }
  }
}
