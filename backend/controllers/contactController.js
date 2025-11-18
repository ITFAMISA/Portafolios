import ContactMessage from '../models/ContactMessage.js';
import { asyncHandler } from '../middleware/errorHandler.js';

// @desc    Send contact message
// @route   POST /api/contact
// @access  Public
export const sendMessage = asyncHandler(async (req, res) => {
  const { name, email, subject, message } = req.body;

  const messageId = await ContactMessage.create({
    name,
    email,
    subject,
    message
  });

  res.status(201).json({
    success: true,
    message: 'Message sent successfully! We will get back to you soon.',
    data: { id: messageId }
  });
});

// @desc    Get all contact messages
// @route   GET /api/contact/messages
// @access  Private
export const getMessages = asyncHandler(async (req, res) => {
  const { is_read, limit, offset } = req.query;

  const filters = {};
  if (is_read !== undefined) filters.is_read = is_read === 'true';
  if (limit) filters.limit = limit;
  if (offset) filters.offset = offset;

  const messages = await ContactMessage.getAll(filters);
  const totalCount = await ContactMessage.getTotalCount();
  const unreadCount = await ContactMessage.getUnreadCount();

  res.json({
    success: true,
    count: messages.length,
    totalCount,
    unreadCount,
    data: messages
  });
});

// @desc    Get single message
// @route   GET /api/contact/messages/:id
// @access  Private
export const getMessage = asyncHandler(async (req, res) => {
  const message = await ContactMessage.getById(req.params.id);

  if (!message) {
    return res.status(404).json({
      success: false,
      message: 'Message not found'
    });
  }

  res.json({
    success: true,
    data: message
  });
});

// @desc    Mark message as read
// @route   PUT /api/contact/messages/:id/read
// @access  Private
export const markAsRead = asyncHandler(async (req, res) => {
  const message = await ContactMessage.getById(req.params.id);

  if (!message) {
    return res.status(404).json({
      success: false,
      message: 'Message not found'
    });
  }

  await ContactMessage.markAsRead(req.params.id);

  res.json({
    success: true,
    message: 'Message marked as read'
  });
});

// @desc    Delete message
// @route   DELETE /api/contact/messages/:id
// @access  Private
export const deleteMessage = asyncHandler(async (req, res) => {
  const message = await ContactMessage.getById(req.params.id);

  if (!message) {
    return res.status(404).json({
      success: false,
      message: 'Message not found'
    });
  }

  await ContactMessage.delete(req.params.id);

  res.json({
    success: true,
    message: 'Message deleted successfully'
  });
});

// @desc    Get unread count
// @route   GET /api/contact/unread-count
// @access  Private
export const getUnreadCount = asyncHandler(async (req, res) => {
  const count = await ContactMessage.getUnreadCount();

  res.json({
    success: true,
    data: { count }
  });
});

export default {
  sendMessage,
  getMessages,
  getMessage,
  markAsRead,
  deleteMessage,
  getUnreadCount
};
