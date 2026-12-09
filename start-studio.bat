@echo off
cd /d "%~dp0app"
if not exist "node_modules" (
  echo Installing Shagun Studio dependencies...
  call npm install
)
echo Starting Shagun Studio on http://localhost:3088 ...
start "" http://localhost:3088
npm run dev
