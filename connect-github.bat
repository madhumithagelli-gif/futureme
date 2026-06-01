@echo off
echo =======================================================
echo  ⚡ FUTUREME GITHUB CONNECTOR
echo =======================================================
echo.
echo [1/3] Checking Git Status...
git status >nul 2>&1
if %errorlevel% neq 0 (
    echo [INFO] Initializing Git repository...
    git init
    git add .
    git commit -m "feat: initial commit for FutureMe platform"
) else (
    echo [SUCCESS] Local Git repository is active.
)
echo.
echo [2/3] Setting up GitHub Remote...
echo Before proceeding, please:
echo  1. Go to https://github.com/new
echo  2. Create a new repository named "futureme" (do NOT initialize it with README or .gitignore)
echo  3. Copy the HTTPS URL (it should look like https://github.com/your-username/futureme.git)
echo.
set /p giturl="Paste your GitHub HTTPS Repository URL here: "
if "%giturl%"=="" (
    echo [ERROR] URL cannot be empty. Setup aborted.
    pause
    exit /b
)
echo.
echo [INFO] Linking to %giturl%...
git remote remove origin >nul 2>&1
git remote add origin %giturl%
git branch -M main
echo.
echo [3/3] Pushing Code to GitHub...
echo [INFO] Launching Git push process (log in if prompted)...
echo.
git push -u origin main
echo.
if %errorlevel% equ 0 (
    echo =======================================================
    echo  🎉 SUCCESS! Your project is now connected to GitHub!
    echo  Visit your repository at: %giturl%
    echo =======================================================
) else (
    echo =======================================================
    echo  [WARNING] Push failed. Make sure your GitHub URL is correct,
    echo  and that you authenticated when prompted.
    echo =======================================================
)
pause
