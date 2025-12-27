# Deploy to Render.com (FREE) - Step by Step Guide

This guide will help you deploy your Spring Boot app to Render.com for FREE.

## Prerequisites
- GitHub account (free)
- Render.com account (free)

## Step 1: Prepare Your Code

### 1.1 Create GitHub Repository

1. Go to https://github.com and sign in
2. Click "New repository"
3. Name it: `tara-computers-backend`
4. Make it **Public** (required for free tier)
5. Click "Create repository"

### 1.2 Push Your Code to GitHub

**If you have Git installed:**

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit"

# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/tara-computers-backend.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**Or use GitHub Desktop:**
1. Download GitHub Desktop: https://desktop.github.com
2. File → Add Local Repository
3. Select your project folder
4. Click "Publish repository" to GitHub

## Step 2: Setup Render.com

### 2.1 Create Account

1. Go to https://render.com
2. Click "Get Started for Free"
3. Sign up with GitHub (easiest way)

### 2.2 Create New Web Service

1. Click "New +" button
2. Select "Web Service"
3. Connect your GitHub repository
4. Select `tara-computers-backend` repository

### 2.3 Configure the Service

**Service Details:**
- **Name**: `tara-computers-backend` (or any name)
- **Region**: Choose closest to you
- **Branch**: `main` (or `master`)

**Build & Deploy:**
- **Root Directory**: Leave empty
- **Environment**: `Java`
- **Build Command**: `mvn clean package -DskipTests`
- **Start Command**: `java -jar target/tara-computers-backend-1.0.0.jar`

**Plan:**
- Select **Free** plan

### 2.4 Add Environment Variables

Click "Advanced" and add these environment variables:

```
SPRING_PROFILES_ACTIVE=prod
SPRING_DATASOURCE_URL=jdbc:postgresql://your-postgres-url
SPRING_DATASOURCE_USERNAME=your-username
SPRING_DATASOURCE_PASSWORD=your-password
JWT_SECRET=your-strong-random-secret-here-min-32-chars
JWT_EXPIRATION=86400000
SPRING_JPA_DATABASE_PLATFORM=org.hibernate.dialect.PostgreSQLDialect
SPRING_JPA_HIBERNATE_DDL_AUTO=update
SPRING_H2_CONSOLE_ENABLED=false
```

**Don't worry about database URL yet - we'll create that next!**

### 2.5 Create PostgreSQL Database

1. Go back to Render dashboard
2. Click "New +" → "PostgreSQL"
3. Configure:
   - **Name**: `tara-computers-db`
   - **Database**: `taracomputers`
   - **User**: (auto-generated)
   - **Region**: Same as your web service
   - **Plan**: **Free**
4. Click "Create Database"

### 2.6 Get Database Connection String

1. Click on your PostgreSQL database
2. Copy the **Internal Database URL** (looks like: `postgresql://user:pass@hostname:5432/dbname`)
3. Go back to your Web Service → Environment
4. Update `SPRING_DATASOURCE_URL` with the Internal Database URL

### 2.7 Generate JWT Secret

```bash
# On Windows PowerShell:
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))

# Or use online generator: https://generate-random.org/api-key-generator
```

Copy the generated secret and paste it in `JWT_SECRET` environment variable.

## Step 3: Deploy

1. Click "Create Web Service"
2. Render will automatically:
   - Build your application
   - Deploy it
   - Show you the URL (e.g., `https://tara-computers-backend.onrender.com`)

**First deployment takes 5-10 minutes!**

## Step 4: Update Frontend API URL

Update your frontend files to use the Render URL:

In `script.js` and `admin.js`, change:
```javascript
const API_BASE_URL = 'http://localhost:8080/api';
```

To:
```javascript
const API_BASE_URL = 'https://your-app-name.onrender.com/api';
```

Then push the updated files to GitHub.

## Step 5: Verify Deployment

1. Visit your app URL: `https://your-app-name.onrender.com`
2. Test API: `https://your-app-name.onrender.com/api/products`
3. Admin panel: `https://your-app-name.onrender.com/admin.html`

## Important Notes about Render Free Tier

### ⚠️ Limitations:
- **App sleeps after 15 minutes of inactivity**
- **Takes 30-60 seconds to wake up** (users wait on first request)
- **512MB RAM limit**
- **750 hours/month free** (enough for always-on small apps)

### ✅ Benefits:
- **Completely FREE**
- **Automatic SSL/HTTPS**
- **Easy deployment**
- **Database included**
- **Auto-deploy on git push**

## Troubleshooting

### Build Fails
- Check build logs in Render dashboard
- Make sure `pom.xml` is correct
- Verify Maven wrapper (`mvnw`) exists in repository

### Database Connection Error
- Use **Internal Database URL** (not External)
- Check environment variables are set correctly
- Verify database is in same region as web service

### App Keeps Sleeping
- Use a service like UptimeRobot (free) to ping your app every 10 minutes
- Or upgrade to paid plan ($7/month) for always-on

### Out of Memory
- Free tier has 512MB RAM limit
- Your app should work fine with this for 100+ products
- If issues occur, optimize or upgrade

## Next Steps

Once deployed:
1. Test all functionality
2. Update frontend with production URL
3. Change default admin password
4. Monitor logs in Render dashboard

---

**Cost: $0/month** ✅

Want help with the deployment? Just ask!

