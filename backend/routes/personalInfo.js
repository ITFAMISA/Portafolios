import express from 'express';
import {
  getPersonalInfo,
  updatePersonalInfo
} from '../controllers/personalInfoController.js';
import { authenticate } from '../middleware/auth.js';
import { uploadSingle } from '../middleware/upload.js';

const router = express.Router();

// Public routes
router.get('/', getPersonalInfo);

// Protected routes
router.put(
  '/',
  authenticate,
  uploadSingle('profile_image'),
  updatePersonalInfo
);

export default router;
