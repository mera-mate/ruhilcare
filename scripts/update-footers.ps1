$root = "C:\Users\Suraj\Desktop\ruhilCareClone"
$footerReplacement = '<footer id="site-footer" class="site-footer"></footer>'
$files = Get-ChildItem -Path $root -Recurse -Filter *.html | Where-Object {
  $_.FullName -notmatch '\\node_modules\\|\\ruhil-care\\|\\scripts\\'
}

foreach ($file in $files) {
  $html = Get-Content -Path $file.FullName -Raw -Encoding UTF8
  if ($html -notmatch '<footer') { continue }

  $html = [regex]::Replace($html, '<footer[\s\S]*?</footer>', $footerReplacement, 1)

  $rel = $file.FullName.Substring($root.Length + 1).Replace('\', '/')
  $depth = 0
  if ($rel -match '^pages/(services|blog)/') { $depth = 2 }
  elseif ($rel -match '^pages/') { $depth = 1 }

  if ($depth -eq 2) { $prefix = '../../assets/js/' }
  elseif ($depth -eq 1) { $prefix = '../assets/js/' }
  else { $prefix = 'assets/js/' }

  if ($html -notmatch 'site-footer\.js') {
    $inject = "<script src=`"${prefix}site-footer.js`"></script>`n  "
    $html = [regex]::Replace($html, '<script src="[^"]*main\.js"></script>', "${inject}<script src=`"${prefix}main.js`"></script>", 1)
  }

  Set-Content -Path $file.FullName -Value $html -Encoding UTF8 -NoNewline
  Write-Output "updated $rel"
}
