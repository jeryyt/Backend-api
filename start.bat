@echo off
echo ========================================
echo   Student Feedback System API
echo ========================================
echo.

echo Installing dependencies...
npm install

echo.
echo Creating .env file from template...
if not exist .env (
    copy env.example .env
    echo .env file created successfully!
) else (
    echo .env file already exists.
)

echo.
echo ========================================
echo   Setup Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Make sure MongoDB is running
echo 2. Update .env file if needed
echo 3. Run: npm run dev
echo.
echo Press any key to start the server...
pause >nul

echo Starting the server...
npm run dev
