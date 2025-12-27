@echo off
REM Build script for Tara Computers Backend (Windows)

echo Building Tara Computers Backend...

REM Clean previous builds
echo Cleaning previous builds...
call mvn clean

REM Build the project
echo Building project...
call mvn package -DskipTests

REM Check if build was successful
if %ERRORLEVEL% EQU 0 (
    echo Build successful!
    echo JAR file location: target\tara-computers-backend-1.0.0.jar
    dir target\tara-computers-backend-1.0.0.jar
    echo.
    echo Next steps:
    echo 1. Copy the JAR file to your server
    echo 2. Copy application-prod.properties to your server
    echo 3. Follow the deployment guide
) else (
    echo Build failed!
    exit /b 1
)

pause

