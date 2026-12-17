# Downloads a portable Node.js (zip, no installer, no admin rights) into .\runtime.
# The zip is checked against a SHA-256 pinned in this script (taken from nodejs.org's SHASUMS256.txt for this exact version),
# so a changed or tampered download is rejected even if the server is compromised. To change the version, update both lines below.
$ErrorActionPreference = 'Stop'
$ver = 'v22.17.1'
$want = 'b1fdb5635ba860f6bf71474f2ca882459a582de49b1d869451e3ad188e3943eb'
$name = "node-$ver-win-x64"
$base = "https://nodejs.org/dist/$ver"
$rt = Join-Path $PSScriptRoot 'runtime'
if (Test-Path (Join-Path $rt 'node.exe')) { return }

[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$tmp = Join-Path $env:TEMP "$name.zip"
Write-Host "Downloading Node.js $ver (about 30 MB) from nodejs.org ..."
Invoke-WebRequest "$base/$name.zip" -OutFile $tmp -UseBasicParsing

$got = (Get-FileHash $tmp -Algorithm SHA256).Hash.ToLower()
if ($got -ne $want) { Remove-Item $tmp -Force; throw "Checksum mismatch (expected $want, got $got), nothing was installed." }

# Keep only node.exe and its licence; the rest of the zip (npm, headers) is not needed.
Add-Type -AssemblyName System.IO.Compression.FileSystem
New-Item -ItemType Directory -Force $rt | Out-Null
$zip = [IO.Compression.ZipFile]::OpenRead($tmp)
try {
  foreach ($e in $zip.Entries) {
    if ($e.FullName -eq "$name/node.exe" -or $e.FullName -eq "$name/LICENSE") {
      [IO.Compression.ZipFileExtensions]::ExtractToFile($e, (Join-Path $rt $e.Name), $true)
    }
  }
} finally { $zip.Dispose() }
Remove-Item $tmp -Force
Write-Host "Node.js $ver installed in $rt"
