import express from 'express';
import {
  getTechnologies,
  getTechnology,
  createTechnology,
  updateTechnology,
  deleteTechnology
} from '../controllers/technologyController.js';
import { authenticate } from '../middleware/auth.js';
import {
  technologyValidation,
  idValidation,
  validate
} from '../middleware/validator.js';

const router = express.Router();

// Public routes
router.get('/', getTechnologies);
router.get('/:id', idValidation, validate, getTechnology);

// Protected routes
router.post(
  '/',
  authenticate,
  technologyValidation,
  validate,
  createTechnology
);

router.put(
  '/:id',
  authenticate,
  idValidation,
  technologyValidation,
  validate,
  updateTechnology
);

router.delete(
  '/:id',
  authenticate,
  idValidation,
  validate,
  deleteTechnology
);

export default router;
