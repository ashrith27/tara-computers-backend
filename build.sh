#!/bin/bash
# Build script for Tara Computers Backend

echo "Building Tara Computers Backend..."

# Clean previous builds
echo "Cleaning previous builds..."
mvn clean

# Build the project
echo "Building project..."
mvn package -DskipTests

# Check if build was successful
if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
    echo "📦 JAR file location: target/tara-computers-backend-1.0.0.jar"
    
    # Show file size
    ls -lh target/tara-computers-backend-1.0.0.jar
    
    echo ""
    echo "Next steps:"
    echo "1. Copy the JAR file to your server"
    echo "2. Copy application-prod.properties to your server"
    echo "3. Follow the deployment guide"
else
    echo "❌ Build failed!"
    exit 1
fi

