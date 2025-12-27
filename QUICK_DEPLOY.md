# Quick Deployment Guide

## Fastest Way to Deploy

### Step 1: Build the Application

**Linux/Mac:**
```bash
chmod +x build.sh
./build.sh
```

**Windows:**
```batch
build.bat
```

### Step 2: Prepare Production Configuration

1. Copy `application-prod.properties` to your deployment directory
2. Update the following values:
   - Database username and password
   - JWT secret (generate with: `openssl rand -base64 32`)
   - CORS allowed origins (your domain)
   - Choose MySQL or PostgreSQL

### Step 3: Transfer to Server

**Using SCP:**
```bash
scp target/tara-computers-backend-1.0.0.jar user@server-ip:/opt/tara-computers/
scp application-prod.properties user@server-ip:/opt/tara-computers/
```

**Or use automated script (Linux/Mac):**
```bash
chmod +x deploy.sh
./deploy.sh ubuntu your-server-ip
```

### Step 4: Setup on Server

**For Linux with systemd:**
```bash
ssh user@server-ip
cd /opt/tara-computers
chmod +x setup-service.sh
sudo ./setup-service.sh
sudo systemctl start tara-computers
sudo systemctl status tara-computers
```

**For Nginx reverse proxy:**
```bash
chmod +x setup-nginx.sh
sudo ./setup-nginx.sh your-domain.com
```

### Step 5: Verify

1. Check application logs: `tail -f /opt/tara-computers/logs/application.log`
2. Test API: `curl http://localhost:8080/api/products`
3. Access admin panel: `http://your-server-ip:8080/admin.html`

---

## Manual Deployment (Simplest)

If you don't want to use scripts, follow these steps:

### 1. Build JAR
```bash
mvn clean package -DskipTests
```

### 2. Create server directory
```bash
mkdir -p /opt/tara-computers/logs
cd /opt/tara-computers
```

### 3. Copy files
- Copy `target/tara-computers-backend-1.0.0.jar` to `/opt/tara-computers/`
- Copy `application-prod.properties` to `/opt/tara-computers/`
- Update database credentials in `application-prod.properties`

### 4. Run application
```bash
java -jar -Xms256m -Xmx512m tara-computers-backend-1.0.0.jar --spring.config.location=file:application-prod.properties
```

### 5. Keep it running (using screen or nohup)
```bash
# Option 1: Using screen
screen -S tara
java -jar -Xms256m -Xmx512m tara-computers-backend-1.0.0.jar --spring.config.location=file:application-prod.properties
# Press Ctrl+A then D to detach

# Option 2: Using nohup
nohup java -jar -Xms256m -Xmx512m tara-computers-backend-1.0.0.jar --spring.config.location=file:application-prod.properties > logs/app.log 2>&1 &
```

---

## Database Setup (Quick)

### MySQL
```bash
sudo apt install mysql-server
sudo mysql_secure_installation

mysql -u root -p
CREATE DATABASE taracomputers;
CREATE USER 'tara_user'@'localhost' IDENTIFIED BY 'your_password';
GRANT ALL PRIVILEGES ON taracomputers.* TO 'tara_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

### PostgreSQL
```bash
sudo apt install postgresql postgresql-contrib
sudo -u postgres psql
CREATE DATABASE taracomputers;
CREATE USER tara_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE taracomputers TO tara_user;
\q
```

---

## Environment Variables (Alternative)

Instead of using `application-prod.properties`, you can use environment variables:

```bash
export SPRING_DATASOURCE_URL=jdbc:mysql://localhost:3306/taracomputers
export SPRING_DATASOURCE_USERNAME=tara_user
export SPRING_DATASOURCE_PASSWORD=your_password
export JWT_SECRET=your_jwt_secret
export SPRING_PROFILES_ACTIVE=prod

java -jar tara-computers-backend-1.0.0.jar
```

---

## Common Issues & Solutions

### Port 8080 already in use
```bash
# Find what's using port 8080
sudo lsof -i :8080
# Kill the process or change server.port in application-prod.properties
```

### Cannot connect to database
```bash
# Check if MySQL/PostgreSQL is running
sudo systemctl status mysql
# or
sudo systemctl status postgresql

# Test connection
mysql -u tara_user -p taracomputers
```

### Permission denied
```bash
# Make sure user has permissions
sudo chown -R $USER:$USER /opt/tara-computers
```

### Out of memory
```bash
# Increase heap size in startup command
java -jar -Xms512m -Xmx1024m tara-computers-backend-1.0.0.jar
```

---

## Security Checklist

- [ ] Changed JWT secret in production config
- [ ] Created separate database user (not root)
- [ ] Set strong database password
- [ ] Disabled H2 console in production
- [ ] Configured CORS with actual domain
- [ ] Setup SSL/HTTPS with Let's Encrypt
- [ ] Configured firewall (only open 80, 443, 22)
- [ ] Changed default admin password
- [ ] Enabled application logging
- [ ] Setup log rotation

---

## Monitoring

### View logs
```bash
# Systemd service logs
sudo journalctl -u tara-computers -f

# Application log file
tail -f /opt/tara-computers/logs/application.log
```

### Check application status
```bash
# Check if service is running
sudo systemctl status tara-computers

# Test API endpoint
curl http://localhost:8080/api/products
```

### Restart application
```bash
sudo systemctl restart tara-computers
```

