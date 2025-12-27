# 🚀 Deploy to Render.com NOW - Step by Step

## ✅ Already Done:
- ✅ Git installed
- ✅ Git repository initialized
- ✅ All files committed

## 📋 What You Need to Do (Takes 10 minutes):

### STEP 1: Create GitHub Account & Repository (5 minutes)

1. **Go to GitHub**: https://github.com
2. **Sign up** (if you don't have account) or **Sign in**
3. **Create New Repository**:
   - Click the **"+"** icon (top right) → **"New repository"**
   - **Repository name**: `tara-computers-backend`
   - **Make it PUBLIC** (required for free Render tier)
   - **DO NOT** check "Initialize with README" (we already have files)
   - Click **"Create repository"**

4. **Copy the repository URL** - You'll see something like:
   ```
   https://github.com/YOUR_USERNAME/tara-computers-backend.git
   ```

### STEP 2: Push Code to GitHub (2 minutes)

**Run these commands in PowerShell** (I'll prepare them for you):

Replace `YOUR_USERNAME` with your actual GitHub username in the commands below:

```powershell
# Add GitHub remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/tara-computers-backend.git

# Rename branch to main (GitHub uses 'main' by default)
git branch -M main

# Push to GitHub
git push -u origin main
```

**When prompted:**
- **Username**: Your GitHub username
- **Password**: Use a **Personal Access Token** (NOT your password!)
  - Go to: https://github.com/settings/tokens
  - Click "Generate new token (classic)"
  - Name it: "Render Deployment"
  - Select scope: `repo` (check the box)
  - Click "Generate token"
  - **Copy the token** and use it as password

### STEP 3: Create Render Account (2 minutes)

1. **Go to Render**: https://render.com
2. **Click "Get Started for Free"**
3. **Sign up with GitHub** (recommended - click "Sign up with GitHub")
4. **Authorize Render** to access your GitHub

### STEP 4: Create Web Service on Render (3 minutes)

1. **In Render Dashboard**, click **"New +"** button
2. **Select "Web Service"**
3. **Connect Repository**:
   - Find and select `tara-computers-backend`
   - Click **"Connect"**

4. **Configure Service**:
   - **Name**: `tara-computers-backend` (or any name you like)
   - **Region**: Choose closest to you (Singapore, Frankfurt, etc.)
   - **Branch**: `main`
   - **Root Directory**: Leave **empty**
   - **Runtime**: `Java`
   - **Build Command**: `mvn clean package -DskipTests`
   - **Start Command**: `java -jar target/tara-computers-backend-1.0.0.jar`
   - **Plan**: Select **Free**

5. **Click "Create Web Service"**

### STEP 5: Create Database on Render (2 minutes)

1. **In Render Dashboard**, click **"New +"** again
2. **Select "PostgreSQL"**
3. **Configure**:
   - **Name**: `tara-computers-db`
   - **Database**: `taracomputers`
   - **User**: (auto-generated, leave default)
   - **Region**: **SAME as your web service** (important!)
   - **Plan**: **Free**
4. **Click "Create Database"**
5. **Wait for database to be ready** (30 seconds)

### STEP 6: Configure Environment Variables (3 minutes)

1. **Go back to your Web Service** in Render
2. Click **"Environment"** tab (on the left)
3. **Add these variables** (click "Add Environment Variable" for each):

```
SPRING_PROFILES_ACTIVE=prod
```

```
SPRING_DATASOURCE_URL=postgresql://YOUR_DB_URL_HERE
```
   - To get the URL: Go to your PostgreSQL database → Copy "Internal Database URL"
   - It looks like: `postgresql://user:password@hostname:5432/dbname`

```
SPRING_DATASOURCE_USERNAME=your_db_username
```
   - From Internal Database URL: the part after `postgresql://` and before `:`

```
SPRING_DATASOURCE_PASSWORD=your_db_password
```
   - From Internal Database URL: the part after username and before `@`

```
SPRING_JPA_DATABASE_PLATFORM=org.hibernate.dialect.PostgreSQLDialect
```

```
SPRING_JPA_HIBERNATE_DDL_AUTO=update
```

```
SPRING_H2_CONSOLE_ENABLED=false
```

```
JWT_SECRET=your-strong-random-secret-here-change-this-min-32-characters-long
```
   - Generate a random string (32+ characters)
   - Or use: https://generate-random.org/api-key-generator

```
JWT_EXPIRATION=86400000
```

4. **Save Changes** (Render will automatically redeploy)

### STEP 7: Wait for Deployment (5-10 minutes)

- Render will automatically:
  - Build your application
  - Deploy it
  - Show logs in real-time

- **Watch the logs** - You'll see build progress
- **When you see "Your service is live at..."** - You're done! 🎉

### STEP 8: Test Your Deployment

1. **Click on your service URL** (something like: `https://tara-computers-backend.onrender.com`)
2. **Test API**: Visit `https://your-app-url.onrender.com/api/products`
3. **Admin Panel**: Visit `https://your-app-url.onrender.com/admin.html`

---

## 🎯 Quick Checklist

- [ ] GitHub account created
- [ ] Repository created (PUBLIC)
- [ ] Code pushed to GitHub
- [ ] Render account created (via GitHub)
- [ ] Web Service created on Render
- [ ] PostgreSQL database created on Render
- [ ] Environment variables configured
- [ ] Deployment successful
- [ ] App is live!

---

## 🆘 Need Help?

### Common Issues:

**Build Fails:**
- Check build logs in Render dashboard
- Make sure `pom.xml` is in repository
- Verify Maven command is correct

**Database Connection Error:**
- Use **Internal Database URL** (not External)
- Make sure database is in **same region** as web service
- Check environment variables are correct

**Can't Push to GitHub:**
- Use Personal Access Token as password (not GitHub password)
- Make sure repository is PUBLIC

---

## 🎉 Success!

Once deployed, your app will be live at:
`https://your-app-name.onrender.com`

**Cost: $0/month** ✅

Next: Update your frontend to use the new URL!

