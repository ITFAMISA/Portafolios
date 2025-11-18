import { body, param, query, validationResult } from 'express-validator';

// Validation result checker
export const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array()
    });
  }
  next();
};

// Auth validations
export const loginValidation = [
  body('username').trim().notEmpty().withMessage('Username is required'),
  body('password').notEmpty().withMessage('Password is required')
];

export const registerValidation = [
  body('username')
    .trim()
    .notEmpty().withMessage('Username is required')
    .isLength({ min: 3, max: 50 }).withMessage('Username must be 3-50 characters'),
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Invalid email format'),
  body('password')
    .notEmpty().withMessage('Password is required')
    .isLength({ min: 8 }).withMessage('Password must be at least 8 characters')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
    .withMessage('Password must contain uppercase, lowercase, number, and special character')
];

// Project validations
export const createProjectValidation = [
  body('title')
    .trim()
    .notEmpty().withMessage('Title is required')
    .isLength({ max: 150 }).withMessage('Title max 150 characters'),
  body('description')
    .trim()
    .notEmpty().withMessage('Description is required'),
  body('category')
    .optional()
    .trim()
    .isLength({ max: 50 }).withMessage('Category max 50 characters'),
  body('status')
    .optional()
    .isIn(['completed', 'in_progress', 'planned']).withMessage('Invalid status'),
  body('is_featured')
    .optional()
    .isBoolean().withMessage('is_featured must be boolean')
];

export const updateProjectValidation = [
  param('id').isInt({ min: 1 }).withMessage('Invalid project ID'),
  ...createProjectValidation
];

// Contact message validation
export const contactValidation = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ max: 100 }).withMessage('Name max 100 characters'),
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Invalid email format'),
  body('subject')
    .optional()
    .trim()
    .isLength({ max: 200 }).withMessage('Subject max 200 characters'),
  body('message')
    .trim()
    .notEmpty().withMessage('Message is required')
    .isLength({ min: 10, max: 5000 }).withMessage('Message must be 10-5000 characters')
];

// Experience validation
export const experienceValidation = [
  body('company')
    .trim()
    .notEmpty().withMessage('Company is required')
    .isLength({ max: 100 }).withMessage('Company max 100 characters'),
  body('position')
    .trim()
    .notEmpty().withMessage('Position is required')
    .isLength({ max: 100 }).withMessage('Position max 100 characters'),
  body('start_date')
    .notEmpty().withMessage('Start date is required')
    .isDate().withMessage('Invalid start date'),
  body('end_date')
    .optional({ nullable: true })
    .isDate().withMessage('Invalid end date'),
  body('is_current')
    .optional()
    .isBoolean().withMessage('is_current must be boolean')
];

// Education validation
export const educationValidation = [
  body('institution')
    .trim()
    .notEmpty().withMessage('Institution is required')
    .isLength({ max: 150 }).withMessage('Institution max 150 characters'),
  body('degree')
    .trim()
    .notEmpty().withMessage('Degree is required')
    .isLength({ max: 100 }).withMessage('Degree max 100 characters'),
  body('start_date')
    .notEmpty().withMessage('Start date is required')
    .isDate().withMessage('Invalid start date'),
  body('end_date')
    .optional({ nullable: true })
    .isDate().withMessage('Invalid end date')
];

// Technology validation
export const technologyValidation = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ max: 50 }).withMessage('Name max 50 characters'),
  body('category')
    .optional()
    .isIn(['frontend', 'backend', 'database', 'tools', 'other'])
    .withMessage('Invalid category'),
  body('proficiency_level')
    .optional()
    .isInt({ min: 0, max: 100 }).withMessage('Proficiency must be 0-100')
];

// ID parameter validation
export const idValidation = [
  param('id').isInt({ min: 1 }).withMessage('Invalid ID')
];

export default {
  validate,
  loginValidation,
  registerValidation,
  createProjectValidation,
  updateProjectValidation,
  contactValidation,
  experienceValidation,
  educationValidation,
  technologyValidation,
  idValidation
};
