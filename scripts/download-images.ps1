# Download Ruhil Care images from Lovable preview CDN
$ErrorActionPreference = "Continue"
$Root = Split-Path $PSScriptRoot -Parent
$AssetsSrc = Join-Path $Root "ruhil-care\src\assets"
$OutDir = Join-Path $Root "assets\images"
$Base = "https://id-preview-c1071383--1996f96e-9aea-4128-9936-eb5d983436de.lovable.app"

$Aliases = @{
  "why-choose-child-hd.jpg" = "why-choose-child.jpg"
}

New-Item -ItemType Directory -Force -Path $OutDir | Out-Null
New-Item -ItemType Directory -Force -Path (Join-Path $OutDir "gallery") | Out-Null

# Build manifest from asset.json files
$manifest = @{}
Get-ChildItem -Path $AssetsSrc -Recurse -Filter "*.asset.json" | ForEach-Object {
  $meta = Get-Content $_.FullName -Raw | ConvertFrom-Json
  $manifest[$meta.original_filename] = $meta.url
}

# Scrape preview homepage for additional asset paths
$html = curl.exe -sL "$Base/"
$matches = [regex]::Matches($html, '/__l5e/assets-v1/[a-f0-9-]+/[\w.\-]+')
foreach ($m in $matches) {
  $path = $m.Value
  $name = $path.Split('/')[-1]
  if (-not $manifest.ContainsKey($name)) { $manifest[$name] = $path }
}

# Scrape JS bundles linked from homepage
$jsMatches = [regex]::Matches($html, '(?:src|href)="(/assets/[^"]+\.js)"')
foreach ($jm in $jsMatches) {
  $jsPath = $jm.Groups[1].Value
  $js = curl.exe -sL "$Base$jsPath"
  $assetMatches = [regex]::Matches($js, '/__l5e/assets-v1/[a-f0-9-]+/[\w.\-]+')
  foreach ($m in $assetMatches) {
    $path = $m.Value
    $name = $path.Split('/')[-1]
    if (-not $manifest.ContainsKey($name)) { $manifest[$name] = $path }
  }
}

Write-Host "Manifest entries: $($manifest.Count)"

# Parse needed filenames from index.html
$indexHtml = Get-Content (Join-Path $Root "index.html") -Raw
$neededMatches = [regex]::Matches($indexHtml, 'assets/images/(?:gallery/)?([\w.\-]+)')
$needed = $neededMatches | ForEach-Object { $_.Groups[1].Value } | Sort-Object -Unique

$downloaded = 0
$missing = @()

foreach ($name in $needed) {
  $sourceName = if ($Aliases.ContainsKey($name)) { $Aliases[$name] } else { $name }
  $sub = if ($name -like "gallery-*") { "gallery" } else { "" }
  $dest = if ($sub) { Join-Path (Join-Path $OutDir $sub) $name } else { Join-Path $OutDir $name }

  if (-not $manifest.ContainsKey($sourceName)) {
    $gitPath = Join-Path $AssetsSrc $sourceName
    if (-not (Test-Path $gitPath) -or (Get-Item $gitPath).Length -eq 0) {
      Push-Location (Join-Path $Root "ruhil-care")
      git checkout HEAD -- "src/assets/$sourceName" 2>$null | Out-Null
      Pop-Location
    }
    if ((Test-Path $gitPath) -and (Get-Item $gitPath).Length -gt 0) {
      Copy-Item $gitPath $dest -Force
      Write-Host "  OK $name from git ($((Get-Item $dest).Length) bytes)"
      $downloaded++
      continue
    }
    $missing += $name
    Write-Warning "No CDN path for: $name (source: $sourceName)"
    continue
  }

  $url = "$Base$($manifest[$sourceName])"
  Write-Host "Fetching $name ..."
  $code = curl.exe -sL -w "%{http_code}" -o $dest $url
  if ($code -eq "200" -and (Test-Path $dest) -and (Get-Item $dest).Length -gt 0) {
    $size = (Get-Item $dest).Length
    Write-Host "  OK $name ($size bytes)"
    $downloaded++
  } else {
    $missing += $name
    Remove-Item $dest -ErrorAction SilentlyContinue
    Write-Warning "  FAIL $name (HTTP $code)"
  }
}

Write-Host "`nDownloaded: $downloaded / $($needed.Count)"
if ($missing.Count) {
  Write-Host "Still missing:"
  $missing | ForEach-Object { Write-Host "  - $_" }
}
