$ErrorActionPreference = 'Stop'
$repo = Join-Path $PSScriptRoot '..'
git -C $repo config --local core.hooksPath .githooks
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
Write-Output 'Installed the local pre-push hook.'
