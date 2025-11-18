import User from '../models/User.js';
import { generateToken } from '../config/jwt.js';
import { asyncHandler } from '../middleware/errorHandler.js';

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
export const login = asyncHandler(async (req, res) => {
  const { username, password } = req.body;

  // Find user
  const user = await User.findByUsername(username);

  if (!user) {
    return res.status(401).json({
      success: false,
      message: 'Invalid credentials'
    });
  }

  // Verify password
  const isMatch = await User.verifyPassword(password, user.password_hash);

  if (!isMatch) {
    return res.status(401).json({
      success: false,
      message: 'Invalid credentials'
    });
  }

  // Generate token
  const token = generateToken({
    id: user.id,
    username: user.username,
    email: user.email
  });

  res.json({
    success: true,
    message: 'Login successful',
    data: {
      user: {
        id: user.id,
        username: user.username,
        email: user.email
      },
      token
    }
  });
});

// @desc    Register new user (admin only - for initial setup)
// @route   POST /api/auth/register
// @access  Public (should be disabled after first user)
export const register = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body;

  // Check if user already exists
  const exists = await User.exists(username, email);

  if (exists) {
    return res.status(400).json({
      success: false,
      message: 'User with this username or email already exists'
    });
  }

  // Create user
  const userId = await User.create({ username, email, password });

  // Generate token
  const token = generateToken({
    id: userId,
    username,
    email
  });

  res.status(201).json({
    success: true,
    message: 'User registered successfully',
    data: {
      user: {
        id: userId,
        username,
        email
      },
      token
    }
  });
});

// @desc    Get current user
// @route   GET /api/auth/me
// @access  Private
export const getMe = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }

  res.json({
    success: true,
    data: user
  });
});

// @desc    Update user password
// @route   PUT /api/auth/password
// @access  Private
export const updatePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  const user = await User.findById(req.user.id);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }

  // Verify current password
  const isMatch = await User.verifyPassword(currentPassword, user.password_hash);

  if (!isMatch) {
    return res.status(401).json({
      success: false,
      message: 'Current password is incorrect'
    });
  }

  // Update password
  await User.update(req.user.id, { password: newPassword });

  res.json({
    success: true,
    message: 'Password updated successfully'
  });
});

export default {
  login,
  register,
  getMe,
  updatePassword
};
