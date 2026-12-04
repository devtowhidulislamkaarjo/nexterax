<#
  Builds ../banijjo-server-deploy.zip ready to upload in cPanel File Manager.

  Usage (PowerShell, inside the server folder):
    ./pack.ps1               # without secrets (set variables in the hosting panel)
    ./pack.ps1 -IncludeEnv   # also include .env (your real credentials)

  Always excluded: .htaccess (cPanel manages its own Passenger .htaccess!), .env.local, node_modules, saved chats, logs.
#>
param([switch]$IncludeEnv)

$ErrorActionPreference = "Stop"
$root = $PSScriptRoot
$zip = Join-Path (Split-Path $root -Parent) "banijjo-server-deploy.zip"
$stage = Join-Path $env:TEMP ("banijjo-server-" + [guid]::NewGuid().ToString("N"))

New-Item -ItemType Directory -Path $stage | Out-Null
$stage = (Get-Item -LiteralPath $stage).FullName
New-Item -ItemType Directory -Path (Join-Path $stage "tmp") | Out-Null

$files = @("server.js", "app.js", "env.js", "set-webhook.js", "package.json", ".env.example", "README.md")
if ($IncludeEnv) { $files += ".env" }
foreach ($f in $files) {
  $src = Join-Path $root $f
  if (Test-Path $src) { Copy-Item $src -Destination $stage -Force }
}
Copy-Item (Join-Path $root "tmp\restart.txt") -Destination (Join-Path $stage "tmp") -Force

if (Test-Path $zip) { Remove-Item $zip -Force }

Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem
$stream = [System.IO.File]::Open($zip, [System.IO.FileMode]::Create)
$archive = New-Object System.IO.Compression.ZipArchive($stream, [System.IO.Compression.ZipArchiveMode]::Create)
Get-ChildItem $stage -Recurse -File -Force | ForEach-Object {
  $rel = $_.FullName.Substring($stage.Length + 1).Replace("\", "/")
  [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($archive, $_.FullName, $rel, [System.IO.Compression.CompressionLevel]::Optimal) | Out-Null
  Write-Host "  + $rel"
}
$archive.Dispose()
$stream.Dispose()
Remove-Item $stage -Recurse -Force

Write-Host ""
Write-Host "Created: $zip"
