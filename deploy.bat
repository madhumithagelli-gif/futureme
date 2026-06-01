@echo off
echo =======================================================
echo  ⚡ FUTUREME VERCEL AUTO-DEPLOYER
echo =======================================================
echo.
echo [1/3] Verifying Vercel Authentication status...
call npx vercel whoami >nul 2>&1
if %errorlevel% neq 0 (
    echo [INFO] You are not logged in to Vercel yet.
    echo [INFO] Opening Vercel login portal. Please select your provider and authenticate...
    echo.
    call npx vercel login
) else (
    echo [SUCCESS] Already authenticated with Vercel.
)
echo.
echo [2/3] Adding GEMINI_API_KEY environment variable to Vercel...
echo [INFO] Calibrating secure production credentials from .env...
set "API_KEY="
if exist .env (
    for /f "usebackq tokens=1,2 delims==" %%i in (".env") do (
        if "%%i"=="GEMINI_API_KEY" set "API_KEY=%%j"
    )
)
if "%API_KEY%"=="" (
    echo [WARNING] GEMINI_API_KEY was not found in your local .env file.
    set /p API_KEY="Please enter your Gemini API Key manually to upload: "
)
call npx vercel env rm GEMINI_API_KEY Production -y >nul 2>&1
call npx vercel env add GEMINI_API_KEY Production "%API_KEY%"
echo.
echo [3/3] Initiating Production Deployment...
echo [INFO] Uploading glassmorphism static public assets and routing serverless functions...
echo.
call npx vercel --prod --yes
echo.
echo =======================================================
echo  🎉 DEPLOYMENT INITIATED SUCCESSFULY!
echo  Check the generated Vercel production URL above.
echo =======================================================
pause
