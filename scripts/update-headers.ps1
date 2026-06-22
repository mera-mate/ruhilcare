$root = Split-Path -Parent $PSScriptRoot
$headerReplacement = '<header id="site-header"></header>'
$headerRe = '(?s)<header[\s\S]*?</header>'

function Get-HtmlFiles($dir) {
  Get-ChildItem -Path $dir -Recurse -Filter "*.html" | Where-Object {
    $_.FullName -notmatch '\\node_modules\\|\\ruhil-care\\|\\scripts\\'
  }
}

foreach ($file in Get-HtmlFiles $root) {
  $html = [System.IO.File]::ReadAllText($file.FullName)
  if ($html -notmatch '<header') { continue }

  $html = [regex]::Replace($html, $headerRe, $headerReplacement, 1)

  $rel = $file.FullName.Substring($root.Length + 1).Replace('\', '/')
  $depth = 0
  if ($rel -match '^pages/(services|blog)/') { $depth = 2 }
  elseif ($rel -match '^pages/') { $depth = 1 }

  $prefix = switch ($depth) {
    2 { '../../assets/js/' }
    1 { '../assets/js/' }
    default { 'assets/js/' }
  }

  if ($html -notmatch 'site-header\.js') {
    $html = $html -replace '(<script src="[^"]*site-footer\.js"></script>)', "<script src=`"${prefix}site-header.js`"></script>`n  `$1"
    if ($html -notmatch 'site-header\.js') {
      $html = $html -replace '(<script src="[^"]*main\.js"></script>)', "<script src=`"${prefix}site-header.js`"></script>`n  `$1"
    }
  }

  [System.IO.File]::WriteAllText($file.FullName, $html)
  Write-Host "updated $rel"
}
