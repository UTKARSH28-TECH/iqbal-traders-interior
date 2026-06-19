$ErrorActionPreference = "Stop"
$workspace = Split-Path -Parent $PSScriptRoot
Set-Location $workspace
$env:NPM_CONFIG_CACHE = Join-Path $workspace ".npm-cache"
& "C:\Program Files\nodejs\npm.cmd" run dev -- --hostname 127.0.0.1 --port 3000 *> (Join-Path $workspace "next-dev.log")
