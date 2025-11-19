import express from 'express';
import {
  getAllThemes,
  getThemeById,
  getActiveTheme,
  getThemesByCategory,
  getThemePreviews,
  createTheme,
  updateTheme,
  setActiveTheme,
  deleteTheme,
  reorderThemes,
} from '../controllers/themeController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/', getAllThemes);
router.get('/active', getActiveTheme);
router.get('/previews', getThemePreviews);
router.get('/category/:category', getThemesByCategory);
router.get('/:id', getThemeById);

// Protected routes (admin only)
router.post('/', protect, createTheme);
router.put('/:id', protect, updateTheme);
router.put('/:id/activate', protect, setActiveTheme);
router.delete('/:id', protect, deleteTheme);
router.post('/reorder', protect, reorderThemes);

export default router;
