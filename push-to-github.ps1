# Script to push code to GitHub
# Run this AFTER creating your GitHub repository

Write-Host "🚀 Preparing to push code to GitHub..." -ForegroundColor Green
Write-Host ""

# Get GitHub username
$githubUsername = Read-Host "Enter your GitHub username"

if ([string]::IsNullOrWhiteSpace($githubUsername)) {
    Write-Host "❌ Username cannot be empty!" -ForegroundColor Red
    exit 1
}

# Repository name
$repoName = "tara-computers-backend"

Write-Host ""
Write-Host "📦 Adding remote repository..." -ForegroundColor Yellow
Write-Host "Repository URL: https://github.com/$githubUsername/$repoName.git"
Write-Host ""

# Add remote
git remote remove origin 2>$null
git remote add origin "https://github.com/$githubUsername/$repoName.git"

Write-Host "✅ Remote added!" -ForegroundColor Green
Write-Host ""

# Rename branch to main
Write-Host "🔄 Renaming branch to main..." -ForegroundColor Yellow
git branch -M main

Write-Host "✅ Branch renamed!" -ForegroundColor Green
Write-Host ""

Write-Host "📤 Pushing code to GitHub..." -ForegroundColor Yellow
Write-Host ""
Write-Host "⚠️  IMPORTANT: When prompted for credentials:" -ForegroundColor Cyan
Write-Host "   - Username: Your GitHub username" -ForegroundColor Cyan
Write-Host "   - Password: Use a PERSONAL ACCESS TOKEN (not your password!)" -ForegroundColor Cyan
Write-Host ""
Write-Host "   To create a token:" -ForegroundColor Cyan
Write-Host "   1. Go to: https://github.com/settings/tokens" -ForegroundColor Cyan
Write-Host "   2. Click 'Generate new token (classic)'" -ForegroundColor Cyan
Write-Host "   3. Select 'repo' scope" -ForegroundColor Cyan
Write-Host "   4. Copy the token and use it as password" -ForegroundColor Cyan
Write-Host ""

# Push to GitHub
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "✅ Successfully pushed to GitHub!" -ForegroundColor Green
    Write-Host ""
    Write-Host "🎉 Next steps:" -ForegroundColor Yellow
    Write-Host "   1. Go to https://render.com" -ForegroundColor White
    Write-Host "   2. Sign up with GitHub" -ForegroundColor White
    Write-Host "   3. Follow DEPLOY_NOW.md for deployment steps" -ForegroundColor White
} else {
    Write-Host ""
    Write-Host "❌ Push failed! Check the error above." -ForegroundColor Red
    Write-Host "   Make sure:" -ForegroundColor Yellow
    Write-Host "   - Repository exists on GitHub" -ForegroundColor Yellow
    Write-Host "   - Repository is PUBLIC" -ForegroundColor Yellow
    Write-Host "   - You used Personal Access Token as password" -ForegroundColor Yellow
}

