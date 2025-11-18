import express from 'express';
import {
  getProjects,
  getProject,
  createProject,
  updateProject,
  deleteProject,
  addProjectImage,
  getCategories
} from '../controllers/projectController.js';
import { authenticate } from '../middleware/auth.js';
import { uploadSingle } from '../middleware/upload.js';
import {
  createProjectValidation,
  updateProjectValidation,
  idValidation,
  validate
} from '../middleware/validator.js';

const router = express.Router();

// Public routes
router.get('/', getProjects);
router.get('/categories', getCategories);
router.get('/:id', idValidation, validate, getProject);

// Protected routes
router.post(
  '/',
  authenticate,
  uploadSingle('featured_image'),
  createProjectValidation,
  validate,
  createProject
);

router.put(
  '/:id',
  authenticate,
  uploadSingle('featured_image'),
  updateProjectValidation,
  validate,
  updateProject
);

router.delete(
  '/:id',
  authenticate,
  idValidation,
  validate,
  deleteProject
);

router.post(
  '/:id/images',
  authenticate,
  uploadSingle('image'),
  idValidation,
  validate,
  addProjectImage
);

export default router;
