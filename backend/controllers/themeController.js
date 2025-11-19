import Theme from '../models/Theme.js';

// Get all themes
export const getAllThemes = async (req, res) => {
  try {
    const themes = await Theme.findAll();
    res.json({
      success: true,
      data: themes,
    });
  } catch (error) {
    console.error('Error fetching themes:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching themes',
      error: error.message,
    });
  }
};

// Get theme by ID
export const getThemeById = async (req, res) => {
  try {
    const theme = await Theme.findById(req.params.id);

    if (!theme) {
      return res.status(404).json({
        success: false,
        message: 'Theme not found',
      });
    }

    res.json({
      success: true,
      data: theme,
    });
  } catch (error) {
    console.error('Error fetching theme:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching theme',
      error: error.message,
    });
  }
};

// Get active theme
export const getActiveTheme = async (req, res) => {
  try {
    const theme = await Theme.getActive();

    if (!theme) {
      // Return default theme if none is active
      const defaultTheme = await Theme.findByName('cyberpunk');
      return res.json({
        success: true,
        data: defaultTheme || null,
      });
    }

    res.json({
      success: true,
      data: theme,
    });
  } catch (error) {
    console.error('Error fetching active theme:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching active theme',
      error: error.message,
    });
  }
};

// Get themes by category
export const getThemesByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const themes = await Theme.findByCategory(category);

    res.json({
      success: true,
      data: themes,
    });
  } catch (error) {
    console.error('Error fetching themes by category:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching themes',
      error: error.message,
    });
  }
};

// Get theme previews (simplified data)
export const getThemePreviews = async (req, res) => {
  try {
    const themes = await Theme.findAll();
    const previews = themes.map((theme) => Theme.formatPreview(theme));

    res.json({
      success: true,
      data: previews,
    });
  } catch (error) {
    console.error('Error fetching theme previews:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching theme previews',
      error: error.message,
    });
  }
};

// Create new theme (admin only)
export const createTheme = async (req, res) => {
  try {
    const themeData = req.body;

    // Validate required fields
    const requiredFields = [
      'name',
      'display_name',
      'primary_500',
      'accent_500',
      'dark_900',
    ];

    for (const field of requiredFields) {
      if (!themeData[field]) {
        return res.status(400).json({
          success: false,
          message: `Missing required field: ${field}`,
        });
      }
    }

    const newTheme = await Theme.create(themeData);

    res.status(201).json({
      success: true,
      message: 'Theme created successfully',
      data: newTheme,
    });
  } catch (error) {
    console.error('Error creating theme:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating theme',
      error: error.message,
    });
  }
};

// Update theme (admin only)
export const updateTheme = async (req, res) => {
  try {
    const { id } = req.params;
    const themeData = req.body;

    const theme = await Theme.findById(id);
    if (!theme) {
      return res.status(404).json({
        success: false,
        message: 'Theme not found',
      });
    }

    const updatedTheme = await Theme.update(id, themeData);

    res.json({
      success: true,
      message: 'Theme updated successfully',
      data: updatedTheme,
    });
  } catch (error) {
    console.error('Error updating theme:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating theme',
      error: error.message,
    });
  }
};

// Set active theme
export const setActiveTheme = async (req, res) => {
  try {
    const { id } = req.params;

    const theme = await Theme.findById(id);
    if (!theme) {
      return res.status(404).json({
        success: false,
        message: 'Theme not found',
      });
    }

    const activeTheme = await Theme.setActive(id);

    res.json({
      success: true,
      message: 'Theme activated successfully',
      data: activeTheme,
    });
  } catch (error) {
    console.error('Error activating theme:', error);
    res.status(500).json({
      success: false,
      message: 'Error activating theme',
      error: error.message,
    });
  }
};

// Delete theme (admin only)
export const deleteTheme = async (req, res) => {
  try {
    const { id } = req.params;

    const theme = await Theme.findById(id);
    if (!theme) {
      return res.status(404).json({
        success: false,
        message: 'Theme not found',
      });
    }

    if (theme.is_default) {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete default theme',
      });
    }

    const deleted = await Theme.delete(id);

    if (!deleted) {
      return res.status(400).json({
        success: false,
        message: 'Could not delete theme',
      });
    }

    res.json({
      success: true,
      message: 'Theme deleted successfully',
    });
  } catch (error) {
    console.error('Error deleting theme:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Error deleting theme',
    });
  }
};

// Reorder themes (admin only)
export const reorderThemes = async (req, res) => {
  try {
    const { order } = req.body;

    if (!Array.isArray(order)) {
      return res.status(400).json({
        success: false,
        message: 'Order must be an array',
      });
    }

    await Theme.updateOrder(order);

    res.json({
      success: true,
      message: 'Themes reordered successfully',
    });
  } catch (error) {
    console.error('Error reordering themes:', error);
    res.status(500).json({
      success: false,
      message: 'Error reordering themes',
      error: error.message,
    });
  }
};
