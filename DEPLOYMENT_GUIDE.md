# Deployment Guide - Tara Computers Backend

This guide covers deploying the Spring Boot application to various server environments.

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Build the Application](#build-the-application)
3. [Deployment Options](#deployment-options)
   - [Option 1: VPS/Cloud Server (Linux)](#option-1-vpscloud-server-linux)
   - [Option 2: Windows Server](#option-2-windows-server)
   - [Option 3: Cloud Platforms](#option-3-cloud-platforms)
4. [Database Setup](#database-setup)
5. [Production Configuration](#production-configuration)
6. [Troubleshooting](#troubleshooting)

---

## Prerequisites

- Java 17 or higher installed on the server
- Maven installed (for building) OR use the built JAR file
- MySQL or PostgreSQL database (for production)
- Domain name (optional, for custom domain)
- 512MB+ RAM minimum (1GB+ recommended)

---

## Build the Application

### Step 1: Build JAR file

```bash
# Clean and build the project
mvn clean package -DskipTests

# The JAR file will be created at:
# target/tara-computers-backend-1.0.0.jar
```

---

## Deployment Options

### Option 1: VPS/Cloud Server (Linux)

#### 1.1 Transfer Files to Server

```bash
# Using SCP
scp target/tara-computers-backend-1.0.0.jar user@your-server-ip:/opt/tara-computers/

# Or use FTP/SFTP client like FileZilla
```

#### 1.2 Setup Directory Structure

```bash
ssh user@your-server-ip

# Create application directory
sudo mkdir -p /opt/tara-computers
sudo chown $USER:$USER /opt/tara-computers
cd /opt/tara-computers

# Create logs directory
mkdir logs
```

#### 1.3 Create Systemd Service (Recommended)

Create service file: `/etc/systemd/system/tara-computers.service`

```ini
[Unit]
Description=Tara Computers Backend Application
After=network.target mysql.service

[Service]
Type=simple
User=your-username
WorkingDirectory=/opt/tara-computers
ExecStart=/usr/bin/java -jar -Xms256m -Xmx512m /opt/tara-computers/tara-computers-backend-1.0.0.jar --spring.config.location=file:/opt/tara-computers/application-prod.properties
Restart=always
RestartSec=10
StandardOutput=append:/opt/tara-computers/logs/application.log
StandardError=append:/opt/tara-computers/logs/application-error.log

[Install]
WantedBy=multi-user.target
```

#### 1.4 Start the Service

```bash
# Reload systemd
sudo systemctl daemon-reload

# Enable service to start on boot
sudo systemctl enable tara-computers

# Start the service
sudo systemctl start tara-computers

# Check status
sudo systemctl status tara-computers

# View logs
sudo journalctl -u tara-computers -f
# Or
tail -f /opt/tara-computers/logs/application.log
```

#### 1.5 Setup Reverse Proxy (Nginx)

Install Nginx:
```bash
sudo apt update
sudo apt install nginx
```

Create Nginx config: `/etc/nginx/sites-available/tara-computers`

```nginx
server {
    listen 80;
    server_name your-domain.com www.your-domain.com;

    # Redirect HTTP to HTTPS (uncomment after SSL setup)
    # return 301 https://$server_name$request_uri;

    # For now, proxy to Spring Boot
    location / {
        proxy_pass http://localhost:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }

    # Increase body size for file uploads
    client_max_body_size 10M;
}

# Uncomment after SSL certificate setup
# server {
#     listen 443 ssl http2;
#     server_name your-domain.com www.your-domain.com;
#     
#     ssl_certificate /etc/letsencrypt/live/your-domain.com/fullchain.pem;
#     ssl_certificate_key /etc/letsencrypt/live/your-domain.com/privkey.pem;
#     
#     location / {
#         proxy_pass http://localhost:8080;
#         proxy_set_header Host $host;
#         proxy_set_header X-Real-IP $remote_addr;
#         proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
#         proxy_set_header X-Forwarded-Proto $scheme;
#     }
# }
```

Enable site:
```bash
sudo ln -s /etc/nginx/sites-available/tara-computers /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

#### 1.6 Setup SSL with Let's Encrypt (Optional but Recommended)

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Get SSL certificate
sudo certbot --nginx -d your-domain.com -d www.your-domain.com

# Auto-renewal is set up automatically
```

---

### Option 2: Windows Server

#### 2.1 Create Application Directory

```powershell
# Create directory
New-Item -ItemType Directory -Path "C:\TaraComputers" -Force
cd C:\TaraComputers
New-Item -ItemType Directory -Path "logs" -Force
```

#### 2.2 Create Windows Service (Using NSSM)

Download NSSM: https://nssm.cc/download

```powershell
# Extract NSSM to C:\nssm

# Install service
C:\nssm\win64\nssm.exe install TaraComputers

# In the GUI that opens, set:
# Path: C:\Program Files\Java\jdk-17\bin\java.exe
# Startup directory: C:\TaraComputers
# Arguments: -jar -Xms256m -Xmx512m C:\TaraComputers\tara-computers-backend-1.0.0.jar --spring.config.location=file:C:\TaraComputers\application-prod.properties

# Start service
C:\nssm\win64\nssm.exe start TaraComputers
```

#### 2.3 Create Batch Script for Manual Start

Create `start.bat`:
```batch
@echo off
cd /d C:\TaraComputers
java -jar -Xms256m -Xmx512m tara-computers-backend-1.0.0.jar --spring.config.location=file:application-prod.properties
pause
```

---

### Option 3: Cloud Platforms

#### 3.1 AWS EC2 / Google Cloud / Azure

Follow Option 1 (VPS/Cloud Server Linux) instructions.

#### 3.2 Heroku

```bash
# Install Heroku CLI
# Login
heroku login

# Create Heroku app
heroku create tara-computers-app

# Add PostgreSQL addon
heroku addons:create heroku-postgresql:hobby-dev

# Set environment variables
heroku config:set SPRING_PROFILES_ACTIVE=prod
heroku config:set JWT_SECRET=your-production-secret-key

# Deploy
git push heroku main
```

#### 3.3 DigitalOcean App Platform

1. Connect your GitHub repository
2. Select "Java" as the buildpack
3. Set build command: `mvn clean package -DskipTests`
4. Set run command: `java -jar target/tara-computers-backend-1.0.0.jar`
5. Add PostgreSQL database
6. Configure environment variables

---

## Database Setup

### MySQL Setup

```sql
-- Login to MySQL
mysql -u root -p

-- Create database
CREATE DATABASE taracomputers CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Create user (optional, recommended)
CREATE USER 'tara_user'@'localhost' IDENTIFIED BY 'strong_password_here';
GRANT ALL PRIVILEGES ON taracomputers.* TO 'tara_user'@'localhost';
FLUSH PRIVILEGES;

-- Exit
EXIT;
```

### PostgreSQL Setup

```sql
-- Login to PostgreSQL
sudo -u postgres psql

-- Create database
CREATE DATABASE taracomputers;

-- Create user
CREATE USER tara_user WITH PASSWORD 'strong_password_here';
GRANT ALL PRIVILEGES ON DATABASE taracomputers TO tara_user;

-- Exit
\q
```

---

## Production Configuration

Create `application-prod.properties` in your deployment directory:

```properties
# Server Configuration
server.port=8080

# Database Configuration (MySQL)
spring.datasource.url=jdbc:mysql://localhost:3306/taracomputers?useSSL=true&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=tara_user
spring.datasource.password=your_strong_password_here
spring.jpa.database-platform=org.hibernate.dialect.MySQLDialect
spring.jpa.hibernate.ddl-auto=update

# OR PostgreSQL
# spring.datasource.url=jdbc:postgresql://localhost:5432/taracomputers
# spring.datasource.username=tara_user
# spring.datasource.password=your_strong_password_here
# spring.jpa.database-platform=org.hibernate.dialect.PostgreSQLDialect
# spring.jpa.hibernate.ddl-auto=update

# JPA Configuration
spring.jpa.show-sql=false
spring.jpa.properties.hibernate.format_sql=false
spring.jpa.properties.hibernate.jdbc.batch_size=20

# H2 Console (DISABLE in production)
spring.h2.console.enabled=false

# JWT Configuration (CHANGE THIS!)
jwt.secret=CHANGE_THIS_TO_A_STRONG_RANDOM_SECRET_IN_PRODUCTION_MIN_32_CHARS
jwt.expiration=86400000

# CORS Configuration (Set your actual domain)
spring.web.cors.allowed-origins=https://your-domain.com,https://www.your-domain.com

# Connection Pool
spring.datasource.hikari.maximum-pool-size=20
spring.datasource.hikari.minimum-idle=5
spring.datasource.hikari.connection-timeout=30000
spring.datasource.hikari.idle-timeout=600000
spring.datasource.hikari.max-lifetime=1800000

# Logging
logging.level.root=INFO
logging.level.com.taracomputers=INFO
logging.file.name=/opt/tara-computers/logs/application.log
logging.file.max-size=10MB
logging.file.max-history=30
```

---

## Quick Start Scripts

I've created deployment scripts in the next section.

---

## Troubleshooting

### Application won't start
- Check Java version: `java -version` (must be 17+)
- Check if port 8080 is available: `netstat -tuln | grep 8080`
- Check logs: `tail -f logs/application.log`

### Database connection errors
- Verify database is running: `sudo systemctl status mysql` (or postgresql)
- Check credentials in application-prod.properties
- Verify database exists
- Check firewall: `sudo ufw status`

### Out of Memory errors
- Increase heap size: Change `-Xmx512m` to `-Xmx1024m` or higher
- Check server RAM: `free -h`

### 404 errors on frontend
- Verify static files are in `src/main/resources/static/`
- Check Nginx configuration
- Verify Spring Boot is serving static files

