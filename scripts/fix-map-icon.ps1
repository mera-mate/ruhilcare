$dir = Join-Path (Split-Path -Parent $PSScriptRoot) "pages\services"
$old = '<div class="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent"><i data-lucide="map-pin"'
$new = '<div class="service-enquiry-contact__icon mt-0.5"><i data-lucide="map-pin"'
Get-ChildItem "$dir\*.html" | ForEach-Object {
  $html = [System.IO.File]::ReadAllText($_.FullName)
  if ($html.Contains($old)) {
    $html = $html.Replace($old, $new)
    [System.IO.File]::WriteAllText($_.FullName, $html)
    Write-Host "fixed $($_.Name)"
  }
}
