import express from 'express';
import {
  sendMessage,
  getMessages,
  getMessage,
  markAsRead,
  deleteMessage,
  getUnreadCount
} from '../controllers/contactController.js';
import { authenticate } from '../middleware/auth.js';
import {
  contactValidation,
  idValidation,
  validate
} from '../middleware/validator.js';

const router = express.Router();

// Public routes
router.post('/', contactValidation, validate, sendMessage);

// Protected routes
router.get('/messages', authenticate, getMessages);
router.get('/unread-count', authenticate, getUnreadCount);
router.get('/messages/:id', authenticate, idValidation, validate, getMessage);
router.put('/messages/:id/read', authenticate, idValidation, validate, markAsRead);
router.delete('/messages/:id', authenticate, idValidation, validate, deleteMessage);

export default router;
