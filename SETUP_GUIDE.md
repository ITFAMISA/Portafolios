# Portfolio Setup Guide

Step-by-step guide to get your portfolio up and running.

## Table of Contents

1. [System Requirements](#system-requirements)
2. [Database Setup](#database-setup)
3. [Backend Setup](#backend-setup)
4. [Frontend Setup](#frontend-setup)
5. [Running the Application](#running-the-application)
6. [Initial Configuration](#initial-configuration)
7. [Common Issues](#common-issues)

## System Requirements

Before starting, ensure you have:

- **Node.js** version 16 or higher
  ```bash
  node --version  # Should be v16.0.0 or higher
  ```

- **MySQL** version 8 or higher
  ```bash
  mysql --version  # Should be 8.0.0 or higher
  ```

- **npm** or **yarn** package manager
  ```bash
  npm --version
  ```

## Database Setup

### Step 1: Access MySQL

```bash
# Login to MySQL as root
mysql -u root -p
# Enter your MySQL root password
```

### Step 2: Create Database

```sql
-- Option 1: Use the provided schema file
source /path/to/Portafolios/database/schema.sql

-- Option 2: Manual creation
CREATE DATABASE portfolio_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE portfolio_db;
```

### Step 3: Load Sample Data (Optional)

```sql
source /path/to/Portafolios/database/seed.sql
```

### Step 4: Create Database User (Recommended)

```sql
CREATE USER 'portfolio_user'@'localhost' IDENTIFIED BY 'your_secure_password';
GRANT ALL PRIVILEGES ON portfolio_db.* TO 'portfolio_user'@'localhost';
FLUSH PRIVILEGES;
```

## Backend Setup

### Step 1: Navigate to Backend Directory

```bash
cd backend
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install:
- Express and middleware
- MySQL driver
- Authentication packages
- File upload handlers
- Security packages

### Step 3: Configure Environment Variables

```bash
# Copy the example file
cp .env.example .env

# Edit the .env file
nano .env  # or use your preferred editor
```

**Required Configuration:**

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_USER=portfolio_user              # Your MySQL user
DB_PASSWORD=your_secure_password     # Your MySQL password
DB_NAME=portfolio_db
DB_PORT=3306

# JWT Configuration
JWT_SECRET=generate-a-random-secret-key-here  # Change this!
JWT_EXPIRE=7d

# CORS
CORS_ORIGIN=http://localhost:5173

# Rate Limiting
RATE_LIMIT_WINDOW=15
RATE_LIMIT_MAX_REQUESTS=100

# File Upload
MAX_FILE_SIZE=5242880
ALLOWED_FILE_TYPES=image/jpeg,image/png,image/webp,image/gif
```

**Generate a secure JWT secret:**

```bash
# Using Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Step 4: Test Backend

```bash
# Start the development server
npm run dev
```

You should see:
```
✅ Database connected successfully
🚀 Server running in development mode
📡 API server: http://localhost:5000
```

### Step 5: Test API

```bash
# In another terminal
curl http://localhost:5000/api/health
```

Expected response:
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2024-01-15T10:00:00.000Z"
}
```

## Frontend Setup

### Step 1: Navigate to Frontend Directory

```bash
cd ../frontend  # From backend directory
# OR
cd frontend     # From root directory
```

### Step 2: Install Dependencies

```bash
npm install
```

This installs:
- React and React DOM
- Vite build tool
- Tailwind CSS
- Framer Motion & GSAP
- React Router
- Axios
- Form handling libraries

### Step 3: Configure Environment Variables

```bash
# Copy the example file
cp .env.example .env

# Edit if needed
nano .env
```

**Default Configuration:**

```env
VITE_API_URL=http://localhost:5000/api
VITE_UPLOADS_URL=http://localhost:5000/uploads
```

### Step 4: Start Development Server

```bash
npm run dev
```

You should see:
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

## Running the Application

### Development Mode

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### Access Points

- **Portfolio Website:** http://localhost:5173
- **Admin Login:** http://localhost:5173/admin/login
- **API:** http://localhost:5000/api

## Initial Configuration

### 1. Login to Admin Panel

1. Navigate to http://localhost:5173/admin/login
2. Use default credentials:
   - Username: `admin`
   - Password: `Admin@123456`

### 2. Change Admin Password

1. After logging in, go to Settings
2. Update your password immediately
3. Use a strong password with:
   - At least 8 characters
   - Uppercase and lowercase letters
   - Numbers
   - Special characters

### 3. Update Personal Information

1. Go to Settings > Personal Information
2. Update:
   - Full name
   - Professional title
   - Bio and long bio
   - Contact information
   - Upload profile image
   - Upload resume/CV

### 4. Add Your Projects

1. Go to Projects
2. Click "Add Project"
3. Fill in:
   - Title and description
   - Upload featured image
   - Add project URL and GitHub URL
   - Select technologies used
   - Set as featured if desired

### 5. Configure Skills

1. Go to Technologies
2. Add your skills:
   - Name
   - Category (frontend/backend/database/tools)
   - Proficiency level (0-100)
   - Icon class (Font Awesome)

### 6. Add Experience

1. Go to Experiences
2. Add work history:
   - Company and position
   - Start and end dates
   - Description
   - Location

### 7. Add Education

1. Go to Education
2. Add educational background:
   - Institution
   - Degree
   - Field of study
   - Dates

### 8. Update Social Links

1. Go to Settings > Social Links
2. Add/update:
   - GitHub
   - LinkedIn
   - Twitter
   - Email
   - Portfolio URL

## Common Issues

### Issue: Database Connection Failed

**Solution:**
```bash
# Check MySQL is running
sudo systemctl status mysql

# Start MySQL if stopped
sudo systemctl start mysql

# Test connection
mysql -u portfolio_user -p portfolio_db
```

### Issue: Port Already in Use

**Solution:**
```bash
# Find what's using port 5000
lsof -i :5000

# Kill the process
kill -9 <PID>

# Or change port in backend/.env
PORT=5001
```

### Issue: CORS Error in Browser

**Solution:**

1. Check backend is running
2. Verify `CORS_ORIGIN` in `backend/.env` matches frontend URL
3. Restart backend server

### Issue: Images Not Loading

**Solution:**

1. Ensure uploads directory exists:
   ```bash
   mkdir -p backend/uploads/{projects,profile}
   ```

2. Check file permissions:
   ```bash
   chmod 755 backend/uploads
   ```

3. Verify `VITE_UPLOADS_URL` in frontend `.env`

### Issue: npm install Fails

**Solution:**

```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Issue: Build Fails

**Solution:**

```bash
# Frontend build issues
cd frontend
npm run build -- --debug

# Check for:
# - Missing environment variables
# - Syntax errors
# - Import path issues
```

## Production Deployment

### Backend

1. Set environment to production:
   ```env
   NODE_ENV=production
   ```

2. Use PM2 for process management:
   ```bash
   npm install -g pm2
   pm2 start server.js --name portfolio-api
   pm2 save
   pm2 startup
   ```

### Frontend

1. Build for production:
   ```bash
   npm run build
   ```

2. Deploy `dist` folder to hosting service

### Security Checklist

- [ ] Change default admin credentials
- [ ] Use strong JWT secret
- [ ] Enable HTTPS
- [ ] Configure firewall
- [ ] Set up database backups
- [ ] Update CORS_ORIGIN to production domain
- [ ] Restrict file upload sizes
- [ ] Enable rate limiting

## Next Steps

1. Customize colors and fonts in `tailwind.config.js`
2. Add your own content through the admin panel
3. Test all features thoroughly
4. Deploy to production
5. Set up monitoring and analytics

## Support

If you encounter issues not covered here:

1. Check the main README.md
2. Review error logs in console
3. Check MySQL error logs
4. Open an issue on GitHub

---

Happy coding! 🚀
