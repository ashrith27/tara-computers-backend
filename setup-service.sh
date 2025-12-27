#!/bin/bash
# Script to setup systemd service for Tara Computers Backend
# Run this on your Linux server after copying files

APP_DIR="/opt/tara-computers"
JAR_FILE="tara-computers-backend-1.0.0.jar"
SERVICE_NAME="tara-computers"
SERVICE_USER=$(whoami)

echo "🔧 Setting up systemd service..."

# Check if running as root
if [ "$EUID" -ne 0 ]; then 
    echo "Please run as root (use sudo)"
    exit 1
fi

# Check if JAR file exists
if [ ! -f "$APP_DIR/$JAR_FILE" ]; then
    echo "❌ JAR file not found at $APP_DIR/$JAR_FILE"
    exit 1
fi

# Create systemd service file
cat > /etc/systemd/system/${SERVICE_NAME}.service << EOF
[Unit]
Description=Tara Computers Backend Application
After=network.target mysql.service

[Service]
Type=simple
User=${SERVICE_USER}
WorkingDirectory=${APP_DIR}
ExecStart=/usr/bin/java -jar -Xms256m -Xmx512m ${APP_DIR}/${JAR_FILE} --spring.config.location=file:${APP_DIR}/application-prod.properties
Restart=always
RestartSec=10
StandardOutput=append:${APP_DIR}/logs/application.log
StandardError=append:${APP_DIR}/logs/application-error.log

[Install]
WantedBy=multi-user.target
EOF

# Reload systemd
systemctl daemon-reload

# Enable service
systemctl enable ${SERVICE_NAME}

echo "✅ Service created successfully!"
echo ""
echo "Service commands:"
echo "  Start:   sudo systemctl start ${SERVICE_NAME}"
echo "  Stop:    sudo systemctl stop ${SERVICE_NAME}"
echo "  Status:  sudo systemctl status ${SERVICE_NAME}"
echo "  Logs:    sudo journalctl -u ${SERVICE_NAME} -f"
echo "  Logs:    tail -f ${APP_DIR}/logs/application.log"

