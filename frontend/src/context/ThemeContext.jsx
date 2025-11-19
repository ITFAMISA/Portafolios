import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { THEME_PRESETS, applyThemeToDOM, getThemeById } from '../config/themes';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  // Load theme from localStorage or default
  useEffect(() => {
    const loadTheme = () => {
      try {
        // Try to get theme from localStorage
        const savedThemeId = localStorage.getItem('theme');
        const savedDarkMode = localStorage.getItem('darkMode');

        // Set dark mode
        if (savedDarkMode !== null) {
          setIsDarkMode(savedDarkMode === 'true');
        }

        // Set theme
        const themeId = savedThemeId || 'cyberpunk';
        const theme = getThemeById(themeId);
        setCurrentTheme(theme);
        applyThemeToDOM(theme);

        // Apply dark mode class
        if (savedDarkMode === 'true' || savedDarkMode === null) {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      } catch (error) {
        console.error('Error loading theme:', error);
        // Fallback to default theme
        const defaultTheme = THEME_PRESETS.cyberpunk;
        setCurrentTheme(defaultTheme);
        applyThemeToDOM(defaultTheme);
        document.documentElement.classList.add('dark');
      } finally {
        setIsLoading(false);
      }
    };

    loadTheme();
  }, []);

  // Change theme
  const changeTheme = useCallback((themeId) => {
    try {
      const theme = getThemeById(themeId);
      setCurrentTheme(theme);
      applyThemeToDOM(theme);
      localStorage.setItem('theme', themeId);

      // Dispatch custom event for theme change
      window.dispatchEvent(
        new CustomEvent('themeChange', {
          detail: { theme, themeId },
        })
      );
    } catch (error) {
      console.error('Error changing theme:', error);
    }
  }, []);

  // Toggle dark mode
  const toggleDarkMode = useCallback(() => {
    setIsDarkMode((prev) => {
      const newValue = !prev;
      localStorage.setItem('darkMode', String(newValue));

      if (newValue) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }

      return newValue;
    });
  }, []);

  // Get all available themes
  const getAvailableThemes = useCallback(() => {
    return Object.values(THEME_PRESETS);
  }, []);

  // Get themes by category
  const getThemesByCategory = useCallback((category) => {
    return Object.values(THEME_PRESETS).filter(
      (theme) => theme.category === category
    );
  }, []);

  const value = {
    currentTheme,
    isDarkMode,
    isLoading,
    changeTheme,
    toggleDarkMode,
    getAvailableThemes,
    getThemesByCategory,
    themePresets: THEME_PRESETS,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeContext;
