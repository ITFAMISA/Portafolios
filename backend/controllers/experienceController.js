import Experience from '../models/Experience.js';
import { asyncHandler } from '../middleware/errorHandler.js';

// @desc    Get all experiences
// @route   GET /api/experiences
// @access  Public
export const getExperiences = asyncHandler(async (req, res) => {
  const experiences = await Experience.getAll();

  res.json({
    success: true,
    count: experiences.length,
    data: experiences
  });
});

// @desc    Get single experience
// @route   GET /api/experiences/:id
// @access  Public
export const getExperience = asyncHandler(async (req, res) => {
  const experience = await Experience.getById(req.params.id);

  if (!experience) {
    return res.status(404).json({
      success: false,
      message: 'Experience not found'
    });
  }

  res.json({
    success: true,
    data: experience
  });
});

// @desc    Create experience
// @route   POST /api/experiences
// @access  Private
export const createExperience = asyncHandler(async (req, res) => {
  const experienceId = await Experience.create(req.body);

  const experience = await Experience.getById(experienceId);

  res.status(201).json({
    success: true,
    message: 'Experience created successfully',
    data: experience
  });
});

// @desc    Update experience
// @route   PUT /api/experiences/:id
// @access  Private
export const updateExperience = asyncHandler(async (req, res) => {
  const experience = await Experience.getById(req.params.id);

  if (!experience) {
    return res.status(404).json({
      success: false,
      message: 'Experience not found'
    });
  }

  await Experience.update(req.params.id, req.body);

  const updatedExperience = await Experience.getById(req.params.id);

  res.json({
    success: true,
    message: 'Experience updated successfully',
    data: updatedExperience
  });
});

// @desc    Delete experience
// @route   DELETE /api/experiences/:id
// @access  Private
export const deleteExperience = asyncHandler(async (req, res) => {
  const experience = await Experience.getById(req.params.id);

  if (!experience) {
    return res.status(404).json({
      success: false,
      message: 'Experience not found'
    });
  }

  await Experience.delete(req.params.id);

  res.json({
    success: true,
    message: 'Experience deleted successfully'
  });
});

export default {
  getExperiences,
  getExperience,
  createExperience,
  updateExperience,
  deleteExperience
};
