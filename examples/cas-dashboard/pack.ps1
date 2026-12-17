# Makes cas-dashboard.zip next to this folder, ready to send. Includes the portable Node.js copy
# (runtime\node.exe) so the dashboard starts without Node or internet access. If it is missing it is
# downloaded first. Leaves out the developer test files and screenshots.
$ErrorActionPreference = 'Stop'
if (-not (Test-Path (Join-Path $PSScriptRoot 'runtime\node.exe'))) {
  & (Join-Path $PSScriptRoot 'get-node.ps1')
  if (-not (Test-Path (Join-Path $PSScriptRoot 'runtime\node.exe'))) { throw 'runtime\node.exe is missing and could not be downloaded' }
}
# the third-party libraries are fetched (and checked against vendor.json) so the package works without internet access
& (Join-Path $PSScriptRoot 'runtime\node.exe') (Join-Path $PSScriptRoot 'server\get-vendor.js')
if ($LASTEXITCODE -ne 0) { throw 'The third-party libraries could not be fetched, nothing was packed.' }
$skip = '^(_chk\.js|cdp-check\.js|layout-check\.js|pack\.ps1|pack\.cmd|shot.*\.png|.*\.out)$'
$items = Get-ChildItem $PSScriptRoot -Force | Where-Object { $_.Name -notmatch $skip }
$zip = Join-Path (Split-Path $PSScriptRoot -Parent) 'cas-dashboard.zip'
if (Test-Path $zip) { Remove-Item $zip -Force }
Compress-Archive -Path $items.FullName -DestinationPath $zip
# the saved tile layout is personal and the function help is copied from CAS at start; leave both out
Add-Type -AssemblyName System.IO.Compression.FileSystem
$z = [IO.Compression.ZipFile]::Open($zip, 'Update')
try { @($z.Entries | Where-Object { $_.FullName -match '^data[\\/](layout\.json$|user-function-details)' }) | ForEach-Object { $_.Delete() } } finally { $z.Dispose() }
Write-Host "Created $zip ($([math]::Round((Get-Item $zip).Length / 1MB, 1)) MB)"