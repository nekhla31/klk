# =====================================================================
#  VAN PRINT - publish the site to GitHub (github.com/nekhla31/klk)
#  1) rebuilds the pages (build.ps1)  2) commits  3) pushes to GitHub
#  GitHub Pages updates the live site 1-2 minutes later.
#  Usage: double-click publier.bat   or   powershell -File publier.ps1 "message"
# =====================================================================
param([string]$Message = '')
Set-Location $PSScriptRoot

$git = $null
$cmd = Get-Command git -ErrorAction SilentlyContinue
if ($cmd) { $git = $cmd.Source } else { $git = "$env:ProgramFiles\Git\cmd\git.exe" }
if (-not (Test-Path $git)) { Write-Host 'Git is not installed: https://git-scm.com/download/win' -ForegroundColor Red; exit 1 }

Write-Host '1/3 Building the pages...' -ForegroundColor Cyan
powershell -NoProfile -ExecutionPolicy Bypass -File "$PSScriptRoot\build.ps1"
if ($LASTEXITCODE -ne 0) { Write-Host 'Build failed.' -ForegroundColor Red; exit 1 }

& $git add -A
$changes = & $git status --porcelain
if (-not $changes) {
  Write-Host 'Nothing new to publish: GitHub is already up to date.' -ForegroundColor Green
  exit 0
}
if (-not $Message) { $Message = 'Update site ' + (Get-Date -Format 'yyyy-MM-dd HH:mm') }

Write-Host '2/3 Saving the changes...' -ForegroundColor Cyan
& $git commit -q -m $Message
if ($LASTEXITCODE -ne 0) { Write-Host 'Commit failed.' -ForegroundColor Red; exit 1 }

Write-Host '3/3 Sending to GitHub...' -ForegroundColor Cyan
& $git pull -q --rebase origin main
if ($LASTEXITCODE -ne 0) { Write-Host 'Could not merge the changes made on GitHub. Ask for help before continuing.' -ForegroundColor Red; exit 1 }
& $git push -q origin main
if ($LASTEXITCODE -ne 0) { Write-Host 'Push failed (check your internet connection or GitHub login).' -ForegroundColor Red; exit 1 }

Write-Host ''
Write-Host 'Published! The live site updates in 1-2 minutes:' -ForegroundColor Green
Write-Host '  https://nekhla31.github.io/klk/'
exit 0
