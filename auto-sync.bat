@echo off
title VAN PRINT - auto-sync GitHub
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0auto-sync.ps1"
pause

