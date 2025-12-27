# Docker Deployment Guide

For easy deployment using Docker and Docker Compose.

## Prerequisites
- Docker installed
- Docker Compose installed

## Quick Start with Docker Compose

### 1. Create docker-compose.yml

```yaml
version: '3.8'

services:
  app:
    build: .
    container_name: tara-computers-backend
    ports:
      - "8080:8080"
    environment:
      - SPRING_DATASOURCE_URL=jdbc:mysql://db:3306/taracomputers
      - SPRING_DATASOURCE_USERNAME=tara_user
      - SPRING_DATASOURCE_PASSWORD=tara_password
      - SPRING_JPA_DATABASE_PLATFORM=org.hibernate.dialect.MySQLDialect
      - JWT_SECRET=your-jwt-secret-here-change-in-production
      - SPRING_PROFILES_ACTIVE=prod
    depends_on:
      - db
    restart: unless-stopped
    volumes:
      - ./logs:/app/logs

  db:
    image: mysql:8.0
    container_name: tara-computers-db
    environment:
      - MYSQL_DATABASE=taracomputers
      - MYSQL_USER=tara_user
      - MYSQL_PASSWORD=tara_password
      - MYSQL_ROOT_PASSWORD=root_password
    volumes:
      - mysql_data:/var/lib/mysql
    restart: unless-stopped
    ports:
      - "3306:3306"

volumes:
  mysql_data:
```

### 2. Create Dockerfile

```dockerfile
FROM openjdk:17-jdk-slim

WORKDIR /app

COPY target/tara-computers-backend-1.0.0.jar app.jar

EXPOSE 8080

ENTRYPOINT ["java", "-jar", "-Xms256m", "-Xmx512m", "app.jar"]
```

### 3. Build and Run

```bash
# Build the JAR first
mvn clean package -DskipTests

# Build and start with Docker Compose
docker-compose up -d

# View logs
docker-compose logs -f

# Stop
docker-compose down
```

## Docker Only (without Compose)

### 1. Build Docker Image

```bash
# Build the JAR
mvn clean package -DskipTests

# Build Docker image
docker build -t tara-computers-backend:1.0.0 .
```

### 2. Run Container

```bash
docker run -d \
  --name tara-computers-backend \
  -p 8080:8080 \
  -e SPRING_DATASOURCE_URL=jdbc:mysql://host.docker.internal:3306/taracomputers \
  -e SPRING_DATASOURCE_USERNAME=tara_user \
  -e SPRING_DATASOURCE_PASSWORD=tara_password \
  -e JWT_SECRET=your-jwt-secret \
  -v $(pwd)/logs:/app/logs \
  tara-computers-backend:1.0.0
```

