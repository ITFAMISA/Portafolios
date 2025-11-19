# Professional Full-Stack Portfolio with CMS

A modern, production-ready portfolio website with integrated Content Management System. Built with React, Node.js, Express, and MySQL, featuring stunning animations, responsive design, and a powerful admin dashboard.

## ✨ Features

### Public Portfolio
- **Hero Section** - Eye-catching landing with animated elements and gradient backgrounds
- **About Section** - Profile showcase with animated statistics counter
- **Skills Section** - Interactive technology grid with proficiency levels
- **Projects Portfolio** - Filterable project gallery with detailed modals
- **Experience Timeline** - Professional journey visualization
- **Contact Form** - Functional contact form with validation
- **Responsive Design** - Mobile-first approach, works on all devices
- **Advanced Animations** - Smooth transitions using Framer Motion and GSAP
- **SEO Optimized** - Meta tags and semantic HTML

### Admin Dashboard
- **Secure Authentication** - JWT-based login system
- **Dashboard Overview** - Statistics and quick actions
- **Project Management** - Full CRUD for portfolio projects
- **Technology Management** - Manage skills and proficiency levels
- **Experience Management** - Add/edit work history
- **Education Management** - Manage educational background
- **Message Inbox** - View and manage contact form submissions
- **Settings Panel** - Configure personal information

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **MySQL** - Relational database
- **JWT** - Authentication
- **Multer** - File uploads
- **Sharp** - Image processing
- **Bcrypt** - Password hashing
- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing
- **Express Rate Limit** - API rate limiting

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Utility-first CSS
- **Framer Motion** - Animation library
- **GSAP** - Advanced animations
- **React Router** - Routing
- **Axios** - HTTP client
- **React Hook Form** - Form handling
- **React Hot Toast** - Notifications
- **Zustand** - State management
- **React Icons** - Icon library

## 📁 Project Structure

```
Portafolios/
├── backend/
│   ├── config/
│   │   ├── database.js          # Database connection
│   │   └── jwt.js                # JWT configuration
│   ├── controllers/              # Request handlers
│   ├── middleware/               # Custom middleware
│   ├── models/                   # Database models
│   ├── routes/                   # API routes
│   ├── uploads/                  # Uploaded files
│   ├── server.js                 # Entry point
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/          # Reusable components
│   │   │   ├── sections/        # Page sections
│   │   │   └── admin/           # Admin components
│   │   ├── pages/
│   │   │   ├── public/          # Public pages
│   │   │   └── admin/           # Admin pages
│   │   ├── api/                 # API client
│   │   ├── context/             # React context
│   │   ├── hooks/               # Custom hooks
│   │   ├── utils/               # Utility functions
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── database/
│   ├── schema.sql               # Database schema
│   └── seed.sql                 # Sample data
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MySQL (v8 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd Portafolios
```

2. **Set up the database**
```bash
# Login to MySQL
mysql -u root -p

# Create database and tables
source database/schema.sql

# (Optional) Load sample data
source database/seed.sql
```

3. **Set up the backend**
```bash
cd backend
npm install

# Copy and configure environment variables
cp .env.example .env
# Edit .env with your database credentials

# Start the server
npm run dev
```

4. **Set up the frontend**
```bash
cd frontend
npm install

# Copy and configure environment variables
cp .env.example .env

# Start the development server
npm run dev
```

5. **Access the application**
- Portfolio: http://localhost:5173
- Admin Panel: http://localhost:5173/admin/login
- API: http://localhost:5000/api

### Default Admin Credentials

```
Username: admin
Password: Admin@123456
```

**⚠️ Important: Change these credentials immediately after first login!**

## ⚙️ Configuration

### Backend Configuration (.env)

```env
# Server
PORT=5000
NODE_ENV=development

# Database
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=portfolio_db
DB_PORT=3306

# JWT
JWT_SECRET=your-super-secret-key
JWT_EXPIRE=7d

# CORS
CORS_ORIGIN=http://localhost:5173

# File Upload
MAX_FILE_SIZE=5242880
ALLOWED_FILE_TYPES=image/jpeg,image/png,image/webp,image/gif
```

### Frontend Configuration (.env)

```env
VITE_API_URL=http://localhost:5000/api
VITE_UPLOADS_URL=http://localhost:5000/uploads
```

## 📊 Database Schema

The application uses 12 main tables:

1. **users** - Admin authentication
2. **personal_info** - Portfolio owner details
3. **projects** - Portfolio projects
4. **project_images** - Project gallery images
5. **project_technologies** - Project-technology relationships
6. **technologies** - Skills and technologies
7. **experiences** - Work experience
8. **education** - Educational background
9. **social_links** - Social media links
10. **site_settings** - Site configuration
11. **contact_messages** - Contact form submissions
12. **themes** - Color palette themes

## 🎨 Theme System

### 8 Professional Color Palettes

The portfolio includes a sophisticated theme system with 8 pre-built themes:

1. **Cyberpunk Neon** (Default) - Electric blues and vibrant cyans
2. **Ocean Deep** - Deep ocean blues with turquoise accents
3. **Sunset Blaze** - Warm oranges and purples
4. **Forest Emerald** - Rich emerald greens with natural tones
5. **Purple Dream** - Elegant purples and magentas
6. **Monochrome Pro** - Sleek grays and whites
7. **Crimson Fire** - Bold reds and deep crimsons
8. **Arctic Ice** - Cool blues and icy whites

### Features

- ✅ Dynamic theme switching without page refresh
- ✅ Modular CSS variables architecture
- ✅ Category-based organization (Vibrant, Professional, Creative, Nature, Minimal)
- ✅ Admin panel for theme management
- ✅ Persistent storage in localStorage and database
- ✅ Dark/Light mode toggle independent of themes
- ✅ RESTful API for theme operations

### Using Themes

**As a User:**
- Click the palette icon in the navigation bar
- Browse themes by category
- Preview themes instantly
- Your selection is automatically saved

**As an Admin:**
- Navigate to `/admin/themes`
- Activate, preview, or delete themes
- Create custom themes (coming soon)

**For Developers:**
See [THEMES_DOCUMENTATION.md](./THEMES_DOCUMENTATION.md) for complete technical documentation.

### Quick Theme Customization

Themes use CSS variables that can be customized:

```css
:root {
  --color-primary-500: #3b82f6;
  --color-accent-500: #06b6d4;
  --color-dark-900: #0f172a;
  --gradient-from: #3b82f6;
  --gradient-to: #06b6d4;
}
```

### Fonts

Update fonts in `frontend/index.html`:

```html
<link href="https://fonts.googleapis.com/css2?family=Your+Font&display=swap" rel="stylesheet">
```

Then update `tailwind.config.js`:

```javascript
fontFamily: {
  sans: ['Your Font', 'sans-serif'],
}
```

## 🔒 Security Features

- Password hashing with bcrypt (12 rounds)
- JWT token authentication
- SQL injection prevention (parameterized queries)
- XSS protection via Helmet
- CORS configuration
- Rate limiting on API endpoints
- Input validation and sanitization
- File upload restrictions

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🚢 Deployment

### Backend Deployment

1. **Set environment to production**
```env
NODE_ENV=production
```

2. **Update CORS origin**
```env
CORS_ORIGIN=https://your-domain.com
```

3. **Deploy to your preferred platform:**
   - VPS (DigitalOcean, Linode, etc.)
   - Railway
   - Render
   - Heroku

### Frontend Deployment

1. **Build for production**
```bash
npm run build
```

2. **Deploy the `dist` folder to:**
   - Vercel
   - Netlify
   - GitHub Pages
   - Your own server

### Database Deployment

- Ensure MySQL is properly configured for production
- Create regular backups
- Use environment variables for all sensitive data

## 📝 API Documentation

### Public Endpoints

```
GET    /api/personal-info       # Get personal information
GET    /api/projects             # Get all projects
GET    /api/projects/:id         # Get single project
GET    /api/technologies         # Get all technologies
GET    /api/experiences          # Get all experiences
GET    /api/education            # Get all education
GET    /api/social-links         # Get social links
POST   /api/contact              # Send contact message
```

### Protected Endpoints (Require Authentication)

```
POST   /api/auth/login           # Login
POST   /api/auth/register        # Register (first time only)
GET    /api/auth/me              # Get current user

POST   /api/projects             # Create project
PUT    /api/projects/:id         # Update project
DELETE /api/projects/:id         # Delete project

POST   /api/technologies         # Create technology
PUT    /api/technologies/:id     # Update technology
DELETE /api/technologies/:id     # Delete technology

POST   /api/themes               # Create theme
PUT    /api/themes/:id           # Update theme
PUT    /api/themes/:id/activate  # Activate theme
DELETE /api/themes/:id           # Delete theme

# Similar CRUD endpoints for:
# - /api/experiences
# - /api/education
# - /api/contact/messages
# - /api/personal-info
# - /api/social-links
```

## 🎯 Performance Optimization

- Code splitting for faster initial load
- Lazy loading of images
- Optimized bundle size with Vite
- CDN-ready static assets
- Database query optimization
- Image compression with Sharp

## 🐛 Troubleshooting

### Database Connection Issues

```bash
# Check MySQL is running
sudo systemctl status mysql

# Verify credentials
mysql -u your_user -p -h localhost
```

### Port Already in Use

```bash
# Find process using port 5000
lsof -i :5000

# Kill the process
kill -9 <PID>
```

### CORS Errors

- Ensure `CORS_ORIGIN` in backend `.env` matches your frontend URL
- Check that backend is running

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 💬 Support

For support, email your-email@example.com or open an issue in the repository.

## 🙏 Acknowledgments

- Design inspired by modern portfolio best practices
- Icons by Font Awesome
- Animations powered by Framer Motion and GSAP

---

Made with ❤️ by Developer
