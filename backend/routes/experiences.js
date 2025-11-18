import express from 'express';
import {
  getExperiences,
  getExperience,
  createExperience,
  updateExperience,
  deleteExperience
} from '../controllers/experienceController.js';
import { authenticate } from '../middleware/auth.js';
import {
  experienceValidation,
  idValidation,
  validate
} from '../middleware/validator.js';

const router = express.Router();

// Public routes
router.get('/', getExperiences);
router.get('/:id', idValidation, validate, getExperience);

// Protected routes
router.post(
  '/',
  authenticate,
  experienceValidation,
  validate,
  createExperience
);

router.put(
  '/:id',
  authenticate,
  idValidation,
  experienceValidation,
  validate,
  updateExperience
);

router.delete(
  '/:id',
  authenticate,
  idValidation,
  validate,
  deleteExperience
);

export default router;
