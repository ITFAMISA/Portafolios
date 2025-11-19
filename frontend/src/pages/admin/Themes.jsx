import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';
import {
  FaPalette,
  FaCheck,
  FaEye,
  FaTrash,
  FaPlus,
  FaEdit,
} from 'react-icons/fa';
import AdminLayout from '@components/admin/AdminLayout';
import { themesAPI } from '@api/index';
import { useTheme } from '../../context/ThemeContext';

const Themes = () => {
  const [themes, setThemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('all');
  const { changeTheme, currentTheme } = useTheme();

  useEffect(() => {
    fetchThemes();
  }, []);

  const fetchThemes = async () => {
    try {
      setLoading(true);
      const response = await themesAPI.getAll();
      setThemes(response.data.data || []);
    } catch (error) {
      console.error('Error fetching themes:', error);
      toast.error('Error loading themes');
    } finally {
      setLoading(false);
    }
  };

  const handleActivateTheme = async (themeId, themeName) => {
    try {
      await themesAPI.activate(themeId);
      toast.success(`${themeName} theme activated!`);

      // Update local state
      setThemes((prev) =>
        prev.map((theme) => ({
          ...theme,
          is_active: theme.id === themeId,
        }))
      );

      // Update frontend theme
      changeTheme(themeName.toLowerCase().replace(/\s+/g, '_'));

      fetchThemes();
    } catch (error) {
      console.error('Error activating theme:', error);
      toast.error('Error activating theme');
    }
  };

  const handlePreviewTheme = (themeName) => {
    const themeId = themeName.toLowerCase().replace(/\s+/g, '_');
    changeTheme(themeId);
    toast.success(`Previewing ${themeName}`);
  };

  const handleDeleteTheme = async (themeId, themeName) => {
    if (!confirm(`Are you sure you want to delete the "${themeName}" theme?`)) {
      return;
    }

    try {
      await themesAPI.delete(themeId);
      toast.success('Theme deleted successfully');
      fetchThemes();
    } catch (error) {
      console.error('Error deleting theme:', error);
      toast.error(error.response?.data?.message || 'Error deleting theme');
    }
  };

  const categories = [
    { id: 'all', name: 'All Themes' },
    { id: 'vibrant', name: 'Vibrant' },
    { id: 'professional', name: 'Professional' },
    { id: 'creative', name: 'Creative' },
    { id: 'nature', name: 'Nature' },
    { id: 'minimal', name: 'Minimal' },
  ];

  const filteredThemes =
    activeFilter === 'all'
      ? themes
      : themes.filter((theme) => theme.category === activeFilter);

  const ThemeCard = ({ theme }) => {
    const isActive = theme.is_active;

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`relative p-6 rounded-xl border transition-all ${
          isActive
            ? 'bg-primary-500/10 border-primary-500 shadow-glow'
            : 'bg-dark-800 border-white/10 hover:border-primary-500/50'
        }`}
      >
        {/* Active Badge */}
        {isActive && (
          <div className="absolute top-3 right-3 bg-primary-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
            <FaCheck /> Active
          </div>
        )}

        {/* Theme Info */}
        <div className="mb-4">
          <h3 className="text-xl font-bold mb-2">{theme.display_name}</h3>
          <p className="text-sm text-gray-400 mb-3">{theme.description}</p>

          {/* Category Badge */}
          <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-dark-700 text-gray-300">
            {theme.category}
          </span>
        </div>

        {/* Color Preview */}
        <div className="mb-4">
          <p className="text-xs text-gray-500 mb-2">Color Palette</p>
          <div className="flex gap-2">
            {/* Primary Gradient */}
            <div
              className="flex-1 h-12 rounded-lg border border-white/20"
              style={{
                background: `linear-gradient(135deg, ${theme.gradient_from}, ${theme.gradient_to})`,
              }}
            />
            {/* Primary Color */}
            <div
              className="w-12 h-12 rounded-lg border border-white/20"
              style={{ backgroundColor: theme.primary_500 }}
            />
            {/* Accent Color */}
            <div
              className="w-12 h-12 rounded-lg border border-white/20"
              style={{ backgroundColor: theme.accent_500 }}
            />
            {/* Dark Color */}
            <div
              className="w-12 h-12 rounded-lg border border-white/20"
              style={{ backgroundColor: theme.dark_900 }}
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          {!isActive && (
            <button
              onClick={() => handleActivateTheme(theme.id, theme.name)}
              className="flex-1 px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
            >
              <FaCheck /> Activate
            </button>
          )}

          <button
            onClick={() => handlePreviewTheme(theme.name)}
            className="px-4 py-2 bg-dark-700 hover:bg-dark-600 text-gray-300 rounded-lg font-medium transition-colors flex items-center gap-2"
          >
            <FaEye /> Preview
          </button>

          {!theme.is_default && (
            <button
              onClick={() => handleDeleteTheme(theme.id, theme.display_name)}
              className="px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-lg font-medium transition-colors"
            >
              <FaTrash />
            </button>
          )}
        </div>
      </motion.div>
    );
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
              <FaPalette className="text-primary-500" />
              Theme Manager
            </h1>
            <p className="text-gray-400">
              Manage and customize your portfolio color themes
            </p>
          </div>

          <button className="px-6 py-3 bg-primary-500 hover:bg-primary-600 text-white rounded-lg font-semibold flex items-center gap-2 transition-colors">
            <FaPlus /> Create Theme
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-dark-800 border border-white/10 rounded-lg p-4">
            <p className="text-gray-400 text-sm mb-1">Total Themes</p>
            <p className="text-2xl font-bold">{themes.length}</p>
          </div>
          <div className="bg-dark-800 border border-white/10 rounded-lg p-4">
            <p className="text-gray-400 text-sm mb-1">Active Theme</p>
            <p className="text-2xl font-bold text-primary-500">
              {themes.find((t) => t.is_active)?.display_name || 'None'}
            </p>
          </div>
          <div className="bg-dark-800 border border-white/10 rounded-lg p-4">
            <p className="text-gray-400 text-sm mb-1">Categories</p>
            <p className="text-2xl font-bold">{categories.length - 1}</p>
          </div>
          <div className="bg-dark-800 border border-white/10 rounded-lg p-4">
            <p className="text-gray-400 text-sm mb-1">Current Theme</p>
            <p className="text-lg font-bold text-accent-500 truncate">
              {currentTheme?.name || 'Loading...'}
            </p>
          </div>
        </div>

        {/* Category Filter */}
        <div className="bg-dark-800 border border-white/10 rounded-lg p-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveFilter(category.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  activeFilter === category.id
                    ? 'bg-primary-500 text-white'
                    : 'bg-dark-700 text-gray-400 hover:bg-dark-600 hover:text-white'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Themes Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500" />
          </div>
        ) : filteredThemes.length === 0 ? (
          <div className="text-center py-20">
            <FaPalette className="mx-auto text-6xl text-gray-600 mb-4" />
            <p className="text-gray-400">No themes found in this category</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredThemes.map((theme) => (
              <ThemeCard key={theme.id} theme={theme} />
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default Themes;
