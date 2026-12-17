Write-Host "Setting up stopwatch project..." -ForegroundColor Cyan

# Check Node.js is available
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host "Node.js not found. Please install it from https://nodejs.org" -ForegroundColor Red
    exit 1
}

Write-Host "Node version:" (node --version) -ForegroundColor Green

# Install serve package (for local dev server)
Write-Host "Installing dev server..." -ForegroundColor Yellow
npm install --no-save serve

Write-Host "Setup complete. Run 'npm run start' to launch." -ForegroundColor Green