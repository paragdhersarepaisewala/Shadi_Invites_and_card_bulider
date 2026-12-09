@echo off
cd /d "%~dp0app"
echo Starting Shagun Studio on http://localhost:3088 ...
start "" http://localhost:3088
npm run dev
