# Copy Lovable asset images from ruhil-care into the static clone.
# Usage (with dev server running in ruhil-care):
#   1. cd ruhil-care && npm run dev
#   2. .\scripts\copy-asset-images.ps1 -BaseUrl "http://localhost:5173"

param(
  [string]$BaseUrl = "http://localhost:5173",
  [string]$AssetsRoot = "ruhil-care\src\assets",
  [string]$OutDir = "assets\images"
)

$ErrorActionPreference = "Stop"
$root = Split-Path (Split-Path $PSScriptRoot -Parent) -Leaf
Set-Location (Join-Path $PSScriptRoot "..")

New-Item -ItemType Directory -Force -Path $OutDir | Out-Null
New-Item -ItemType Directory -Force -Path "$OutDir\gallery" | Out-Null

Get-ChildItem -Path $AssetsRoot -Recurse -Filter "*.asset.json" | ForEach-Object {
  $meta = Get-Content $_.FullName | ConvertFrom-Json
  $url = $BaseUrl + $meta.url
  $destName = $meta.original_filename
  $sub = if ($_.DirectoryName -match "gallery") { "gallery" } else { "" }
  $dest = if ($sub) { Join-Path $OutDir $sub $destName } else { Join-Path $OutDir $destName }
  Write-Host "Fetching $url -> $dest"
  try {
    Invoke-WebRequest -Uri $url -OutFile $dest -UseBasicParsing
  } catch {
    Write-Warning "Failed: $url"
  }
}

Write-Host "Done. For images without .asset.json (who-we-are.jpg, etc.), browse the dev server and save manually."
