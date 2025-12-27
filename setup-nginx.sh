#!/bin/bash
# Script to setup Nginx reverse proxy
# Run this on your Linux server

DOMAIN=$1

if [ -z "$DOMAIN" ]; then
    echo "Usage: ./setup-nginx.sh <your-domain.com>"
    echo "Example: ./setup-nginx.sh taracomputers.com"
    exit 1
fi

echo "🌐 Setting up Nginx for $DOMAIN..."

# Check if running as root
if [ "$EUID" -ne 0 ]; then 
    echo "Please run as root (use sudo)"
    exit 1
fi

# Check if Nginx is installed
if ! command -v nginx &> /dev/null; then
    echo "Installing Nginx..."
    apt update
    apt install -y nginx
fi

# Create Nginx configuration
cat > /etc/nginx/sites-available/tara-computers << EOF
server {
    listen 80;
    server_name ${DOMAIN} www.${DOMAIN};

    location / {
        proxy_pass http://localhost:8080;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }

    client_max_body_size 10M;
}
EOF

# Enable site
ln -sf /etc/nginx/sites-available/tara-computers /etc/nginx/sites-enabled/

# Remove default site
rm -f /etc/nginx/sites-enabled/default

# Test configuration
nginx -t

if [ $? -eq 0 ]; then
    systemctl restart nginx
    echo "✅ Nginx configured successfully!"
    echo ""
    echo "Next steps:"
    echo "1. Point your domain DNS A record to this server's IP"
    echo "2. Setup SSL: sudo certbot --nginx -d ${DOMAIN} -d www.${DOMAIN}"
else
    echo "❌ Nginx configuration test failed!"
    exit 1
fi

