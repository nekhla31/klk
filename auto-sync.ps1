# =====================================================================
#  VAN PRINT - AUTOMATIC sync with GitHub
#  Leave this window open: every time a file of the project changes,
#  the site is rebuilt and sent to GitHub automatically (publier.ps1).
#  Stop it with Ctrl+C or by closing the window.
# =====================================================================
Set-Location $PSScriptRoot
$CheckEverySeconds = 15   # how often changes are checked
$QuietSeconds      = 8    # wait until you stop editing before publishing

function Get-Stamp {
  $files = Get-ChildItem -Path $PSScriptRoot -Recurse -File -Force -ErrorAction SilentlyContinue |
    Where-Object { $_.FullName -notmatch '\\\.git\\' }
  $sum = 0L
  foreach ($f in $files) { $sum += $f.LastWriteTimeUtc.Ticks % 1000000007 + $f.Length }
  return "$($files.Count):$sum"
}

Write-Host 'VAN PRINT auto-sync is running.' -ForegroundColor Green
Write-Host 'Every change in this folder will be published to https://nekhla31.github.io/klk/'
Write-Host 'Leave this window open. Press Ctrl+C to stop.'
Write-Host ''

$last = Get-Stamp
# publish anything pending at start-up
powershell -NoProfile -ExecutionPolicy Bypass -File "$PSScriptRoot\publier.ps1" | Out-Host
$last = Get-Stamp

while ($true) {
  Start-Sleep -Seconds $CheckEverySeconds
  $now = Get-Stamp
  if ($now -eq $last) { continue }
  # wait until the files stop changing
  do { $prev = $now; Start-Sleep -Seconds $QuietSeconds; $now = Get-Stamp } while ($now -ne $prev)
  Write-Host ("[{0}] Change detected, publishing..." -f (Get-Date -Format 'HH:mm:ss')) -ForegroundColor Yellow
  powershell -NoProfile -ExecutionPolicy Bypass -File "$PSScriptRoot\publier.ps1" | Out-Host
  $last = Get-Stamp
}
