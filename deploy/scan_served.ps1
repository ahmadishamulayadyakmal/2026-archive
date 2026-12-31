# Usage: powershell -File scan_served.ps1 <base-url>
# Fetches every file in site/ from the live URL and greps text for private markers; removed paths must be 404.
param([string]$Base = "https://archive-2026-lovat.vercel.app")
$Base = $Base.TrimEnd('/')
$root = (Resolve-Path (Join-Path $PSScriptRoot "..\site")).Path
$files = Get-ChildItem $root -Recurse -File | Where-Object { $_.FullName -notmatch '\\\.vercel\\|\\\.gitignore$' } | ForEach-Object { $_.FullName.Substring($root.Length + 1).Replace('\', '/') }
$bad = 'D:[\\/]|C:[\\/]Users|R9000P|file://|[A-Za-z]:\\\\|AIza[0-9A-Za-z_-]{20,}|[\w.+-]+@[\w-]+\.(com|org|id|net)'
$problems = 0
foreach ($f in @('') + $files) {
  try { $r = Invoke-WebRequest -Uri "$Base/$f`?r=$([guid]::NewGuid())" -UseBasicParsing } catch { Write-Output "PROBLEM $f $($_.Exception.Message)"; $problems++; continue }
  $ct = $r.Headers['Content-Type']
  $hit = ''
  if ($ct -match 'text|json|javascript|svg|xml') { $m = [regex]::Match([string]$r.Content, $bad); if ($m.Success) { $hit = $m.Value } }
  if ($r.StatusCode -ne 200 -or $hit) { Write-Output "PROBLEM $f $($r.StatusCode) $hit"; $problems++ }
}
Write-Output "served files checked: $($files.Count + 1) problems: $problems"
foreach ($p in @('screens/_shot.mjs','screens/v4-1280-hero.png','screens/','deploy/V1_journey.md','check/v4_check.md','.vercel/project.json','vercel.json','README.md','data/archive.json')) {
  try { $r = Invoke-WebRequest -Uri "$Base/$p" -UseBasicParsing; $code = $r.StatusCode } catch { $code = [int]$_.Exception.Response.StatusCode }
  $ok = if ($code -eq 404) { 'OK' } else { $problems++; 'NOT 404' }
  Write-Output "must be 404: $p $code $ok"
}
if ($problems) { Write-Output "FAILURES $problems" } else { Write-Output "ALL OK" }
