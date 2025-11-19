import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Public Pages
import Home from '@pages/public/Home';
import ProjectDetail from '@pages/public/ProjectDetail';

// Admin Pages
import AdminLogin from '@pages/admin/Login';
import AdminDashboard from '@pages/admin/Dashboard';
import AdminProjects from '@pages/admin/Projects';
import AdminTechnologies from '@pages/admin/Technologies';
import AdminExperiences from '@pages/admin/Experiences';
import AdminEducation from '@pages/admin/Education';
import AdminMessages from '@pages/admin/Messages';
import AdminSettings from '@pages/admin/Settings';
import AdminThemes from '@pages/admin/Themes';

// Context
import { AuthProvider } from '@context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';

// Protected Route
import ProtectedRoute from '@components/common/ProtectedRoute';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
        <div className="min-h-screen bg-dark-900">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/project/:id" element={<ProjectDetail />} />

            {/* Admin Routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
            <Route path="/admin/projects" element={<ProtectedRoute><AdminProjects /></ProtectedRoute>} />
            <Route path="/admin/technologies" element={<ProtectedRoute><AdminTechnologies /></ProtectedRoute>} />
            <Route path="/admin/experiences" element={<ProtectedRoute><AdminExperiences /></ProtectedRoute>} />
            <Route path="/admin/education" element={<ProtectedRoute><AdminEducation /></ProtectedRoute>} />
            <Route path="/admin/messages" element={<ProtectedRoute><AdminMessages /></ProtectedRoute>} />
            <Route path="/admin/settings" element={<ProtectedRoute><AdminSettings /></ProtectedRoute>} />
            <Route path="/admin/themes" element={<ProtectedRoute><AdminThemes /></ProtectedRoute>} />
          </Routes>

          {/* Toast Notifications */}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3000,
              style: {
                background: '#1a1a1a',
                color: '#fff',
                border: '1px solid rgba(255, 255, 255, 0.1)',
              },
              success: {
                iconTheme: {
                  primary: '#10b981',
                  secondary: '#fff',
                },
              },
              error: {
                iconTheme: {
                  primary: '#ef4444',
                  secondary: '#fff',
                },
              },
            }}
          />
        </div>
      </Router>
    </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
