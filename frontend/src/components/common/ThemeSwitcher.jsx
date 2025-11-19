import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import {
  FaPalette,
  FaMoon,
  FaSun,
  FaCheck,
  FaTimes,
} from 'react-icons/fa';

const ThemeSwitcher = ({ className = '' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const dropdownRef = useRef(null);
  const {
    currentTheme,
    isDarkMode,
    changeTheme,
    toggleDarkMode,
    getAvailableThemes,
    getThemesByCategory,
  } = useTheme();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const categories = [
    { id: 'all', name: 'All Themes' },
    { id: 'vibrant', name: 'Vibrant' },
    { id: 'professional', name: 'Professional' },
    { id: 'creative', name: 'Creative' },
    { id: 'nature', name: 'Nature' },
    { id: 'minimal', name: 'Minimal' },
  ];

  const themes =
    selectedCategory === 'all'
      ? getAvailableThemes()
      : getThemesByCategory(selectedCategory);

  const handleThemeChange = (themeId) => {
    changeTheme(themeId);
    // Optional: close dropdown after selection
    // setIsOpen(false);
  };

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-dark-800 hover:bg-dark-700 border border-white/10 transition-all duration-200 hover:border-primary-500/50"
        aria-label="Open theme selector"
      >
        <FaPalette className="text-primary-500" />
        <span className="hidden sm:inline text-sm font-medium">Theme</span>
      </button>

      {/* Dropdown Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 mt-2 w-80 bg-dark-900 border border-white/10 rounded-xl shadow-2xl z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 border-b border-white/10 bg-dark-800">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <FaPalette className="text-primary-500" />
                  Choose Theme
                </h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 hover:bg-white/10 rounded-lg transition-colors"
                  aria-label="Close theme selector"
                >
                  <FaTimes className="text-gray-400" />
                </button>
              </div>

              {/* Dark Mode Toggle */}
              <button
                onClick={toggleDarkMode}
                className="w-full flex items-center justify-between p-2 rounded-lg bg-dark-700 hover:bg-dark-600 transition-colors"
              >
                <span className="text-sm font-medium">Dark Mode</span>
                <div className="flex items-center gap-2">
                  {isDarkMode ? (
                    <FaMoon className="text-blue-400" />
                  ) : (
                    <FaSun className="text-yellow-400" />
                  )}
                  <div
                    className={`w-12 h-6 rounded-full transition-colors ${
                      isDarkMode ? 'bg-primary-500' : 'bg-gray-600'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 mt-0.5 rounded-full bg-white transition-transform ${
                        isDarkMode ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </div>
                </div>
              </button>
            </div>

            {/* Category Filter */}
            <div className="p-3 border-b border-white/10 bg-dark-850">
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                      selectedCategory === category.id
                        ? 'bg-primary-500 text-white'
                        : 'bg-dark-700 text-gray-400 hover:bg-dark-600 hover:text-white'
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Theme List */}
            <div className="max-h-96 overflow-y-auto p-3">
              <div className="grid grid-cols-1 gap-2">
                {themes.map((theme) => {
                  const isActive = currentTheme?.id === theme.id;

                  return (
                    <motion.button
                      key={theme.id}
                      onClick={() => handleThemeChange(theme.id)}
                      className={`relative p-3 rounded-lg border transition-all text-left ${
                        isActive
                          ? 'bg-primary-500/10 border-primary-500'
                          : 'bg-dark-800 border-white/10 hover:bg-dark-700 hover:border-primary-500/50'
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-semibold text-sm mb-1">
                            {theme.name}
                          </h4>
                          <p className="text-xs text-gray-400 mb-2">
                            {theme.description}
                          </p>

                          {/* Color Preview */}
                          <div className="flex gap-1">
                            <div
                              className="w-6 h-6 rounded border border-white/20"
                              style={{
                                background: `linear-gradient(135deg, ${theme.colors.gradient.from}, ${theme.colors.gradient.to})`,
                              }}
                            />
                            <div
                              className="w-6 h-6 rounded border border-white/20"
                              style={{ backgroundColor: theme.colors.primary[500] }}
                            />
                            <div
                              className="w-6 h-6 rounded border border-white/20"
                              style={{ backgroundColor: theme.colors.accent[500] }}
                            />
                          </div>
                        </div>

                        {isActive && (
                          <div className="flex items-center justify-center w-6 h-6 rounded-full bg-primary-500">
                            <FaCheck className="text-white text-xs" />
                          </div>
                        )}
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Footer */}
            <div className="p-3 border-t border-white/10 bg-dark-800">
              <p className="text-xs text-center text-gray-500">
                Current: <span className="text-primary-500 font-medium">{currentTheme?.name}</span>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ThemeSwitcher;
