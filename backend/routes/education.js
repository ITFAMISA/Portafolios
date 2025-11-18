import express from 'express';
import {
  getEducation,
  getEducationById,
  createEducation,
  updateEducation,
  deleteEducation
} from '../controllers/educationController.js';
import { authenticate } from '../middleware/auth.js';
import {
  educationValidation,
  idValidation,
  validate
} from '../middleware/validator.js';

const router = express.Router();

// Public routes
router.get('/', getEducation);
router.get('/:id', idValidation, validate, getEducationById);

// Protected routes
router.post(
  '/',
  authenticate,
  educationValidation,
  validate,
  createEducation
);

router.put(
  '/:id',
  authenticate,
  idValidation,
  educationValidation,
  validate,
  updateEducation
);

router.delete(
  '/:id',
  authenticate,
  idValidation,
  validate,
  deleteEducation
);

export default router;
