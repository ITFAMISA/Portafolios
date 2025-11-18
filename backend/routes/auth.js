import express from 'express';
import {
  login,
  register,
  getMe,
  updatePassword
} from '../controllers/authController.js';
import { authenticate } from '../middleware/auth.js';
import {
  loginValidation,
  registerValidation,
  validate
} from '../middleware/validator.js';

const router = express.Router();

// Public routes
router.post('/login', loginValidation, validate, login);
router.post('/register', registerValidation, validate, register);

// Protected routes
router.get('/me', authenticate, getMe);
router.put('/password', authenticate, updatePassword);

export default router;
