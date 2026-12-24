@echo off
title Chalk GP
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo This needs Node.js from https://nodejs.org  Or use ChalkGP.exe instead.
  pause
  exit /b
)
node server.js
pause
