import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FaHome,
  FaProjectDiagram,
  FaCode,
  FaBriefcase,
  FaGraduationCap,
  FaEnvelope,
  FaCog,
  FaPalette,
  FaSignOutAlt,
  FaBars,
  FaTimes,
} from 'react-icons/fa';
import { useAuth } from '@context/AuthContext';

const AdminLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const menuItems = [
    { name: 'Dashboard', path: '/admin', icon: <FaHome /> },
    { name: 'Projects', path: '/admin/projects', icon: <FaProjectDiagram /> },
    { name: 'Technologies', path: '/admin/technologies', icon: <FaCode /> },
    { name: 'Experiences', path: '/admin/experiences', icon: <FaBriefcase /> },
    { name: 'Education', path: '/admin/education', icon: <FaGraduationCap /> },
    { name: 'Messages', path: '/admin/messages', icon: <FaEnvelope /> },
    { name: 'Themes', path: '/admin/themes', icon: <FaPalette /> },
    { name: 'Settings', path: '/admin/settings', icon: <FaCog /> },
  ];

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-dark-900 flex">
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: sidebarOpen ? 256 : 80 }}
        className="bg-dark-800 border-r border-white/10 flex-shrink-0 transition-all duration-300"
      >
        <div className="h-full flex flex-col">
          {/* Logo */}
          <div className="p-6 border-b border-white/10 flex items-center justify-between">
            {sidebarOpen ? (
              <h2 className="text-xl font-display font-bold text-gradient">
                Portfolio Admin
              </h2>
            ) : (
              <span className="text-xl font-bold text-primary-500">P</span>
            )}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-gray-400 hover:text-white transition-colors md:block hidden"
            >
              {sidebarOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>

          {/* Menu Items */}
          <nav className="flex-1 p-4 space-y-2">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  location.pathname === item.path
                    ? 'bg-primary-600 text-white'
                    : 'text-gray-400 hover:bg-dark-700 hover:text-white'
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                {sidebarOpen && <span>{item.name}</span>}
              </Link>
            ))}
          </nav>

          {/* User & Logout */}
          <div className="p-4 border-t border-white/10">
            {sidebarOpen ? (
              <>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-primary-600 flex items-center justify-center text-white font-semibold">
                    {user?.username?.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-medium text-sm">{user?.username}</p>
                    <p className="text-xs text-gray-400">{user?.email}</p>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:bg-dark-700 hover:text-white transition-all"
                >
                  <FaSignOutAlt />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center p-3 rounded-lg text-gray-400 hover:bg-dark-700 hover:text-white transition-all"
              >
                <FaSignOutAlt />
              </button>
            )}
          </div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
        {/* Header */}
        <header className="bg-dark-800 border-b border-white/10 p-6">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-gray-400 hover:text-white transition-colors md:hidden"
            >
              <FaBars />
            </button>

            <div className="flex items-center gap-4">
              <Link
                to="/"
                target="_blank"
                className="text-sm text-gray-400 hover:text-primary-400 transition-colors"
              >
                View Portfolio →
              </Link>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-6 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
};

export default AdminLayout;
