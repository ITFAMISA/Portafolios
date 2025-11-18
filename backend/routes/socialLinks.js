import express from 'express';
import {
  getSocialLinks,
  getSocialLink,
  createSocialLink,
  updateSocialLink,
  deleteSocialLink
} from '../controllers/socialLinkController.js';
import { authenticate } from '../middleware/auth.js';
import {
  idValidation,
  validate
} from '../middleware/validator.js';

const router = express.Router();

// Public routes
router.get('/', getSocialLinks);
router.get('/:id', idValidation, validate, getSocialLink);

// Protected routes
router.post('/', authenticate, createSocialLink);
router.put('/:id', authenticate, idValidation, validate, updateSocialLink);
router.delete('/:id', authenticate, idValidation, validate, deleteSocialLink);

export default router;
