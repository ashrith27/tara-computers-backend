#!/bin/bash
# Deployment script for Linux servers
# Usage: ./deploy.sh server-user server-ip

if [ "$#" -ne 2 ]; then
    echo "Usage: ./deploy.sh <server-user> <server-ip>"
    echo "Example: ./deploy.sh ubuntu 192.168.1.100"
    exit 1
fi

SERVER_USER=$1
SERVER_IP=$2
APP_NAME="tara-computers-backend"
JAR_FILE="target/tara-computers-backend-1.0.0.jar"
REMOTE_DIR="/opt/tara-computers"

echo "🚀 Deploying to $SERVER_USER@$SERVER_IP..."

# Check if JAR file exists
if [ ! -f "$JAR_FILE" ]; then
    echo "❌ JAR file not found. Please build the project first:"
    echo "   ./build.sh"
    exit 1
fi

# Build if not already built
if [ ! -f "$JAR_FILE" ]; then
    echo "Building project..."
    ./build.sh
fi

# Create remote directory structure
echo "📁 Creating remote directory structure..."
ssh $SERVER_USER@$SERVER_IP "sudo mkdir -p $REMOTE_DIR && sudo mkdir -p $REMOTE_DIR/logs && sudo chown -R $SERVER_USER:$SERVER_USER $REMOTE_DIR"

# Copy JAR file
echo "📦 Copying JAR file..."
scp $JAR_FILE $SERVER_USER@$SERVER_IP:$REMOTE_DIR/

# Copy production properties (if exists)
if [ -f "application-prod.properties" ]; then
    echo "⚙️  Copying production configuration..."
    scp application-prod.properties $SERVER_USER@$SERVER_IP:$REMOTE_DIR/
else
    echo "⚠️  Warning: application-prod.properties not found. Please create it manually."
fi

echo "✅ Files copied successfully!"
echo ""
echo "Next steps on the server:"
echo "1. SSH into the server: ssh $SERVER_USER@$SERVER_IP"
echo "2. Update application-prod.properties with your database credentials"
echo "3. Setup systemd service (see DEPLOYMENT_GUIDE.md)"
echo "4. Start the service: sudo systemctl start tara-computers"

