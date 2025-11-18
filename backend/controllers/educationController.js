import Education from '../models/Education.js';
import { asyncHandler } from '../middleware/errorHandler.js';

// @desc    Get all education entries
// @route   GET /api/education
// @access  Public
export const getEducation = asyncHandler(async (req, res) => {
  const education = await Education.getAll();

  res.json({
    success: true,
    count: education.length,
    data: education
  });
});

// @desc    Get single education entry
// @route   GET /api/education/:id
// @access  Public
export const getEducationById = asyncHandler(async (req, res) => {
  const education = await Education.getById(req.params.id);

  if (!education) {
    return res.status(404).json({
      success: false,
      message: 'Education entry not found'
    });
  }

  res.json({
    success: true,
    data: education
  });
});

// @desc    Create education entry
// @route   POST /api/education
// @access  Private
export const createEducation = asyncHandler(async (req, res) => {
  const educationId = await Education.create(req.body);

  const education = await Education.getById(educationId);

  res.status(201).json({
    success: true,
    message: 'Education entry created successfully',
    data: education
  });
});

// @desc    Update education entry
// @route   PUT /api/education/:id
// @access  Private
export const updateEducation = asyncHandler(async (req, res) => {
  const education = await Education.getById(req.params.id);

  if (!education) {
    return res.status(404).json({
      success: false,
      message: 'Education entry not found'
    });
  }

  await Education.update(req.params.id, req.body);

  const updatedEducation = await Education.getById(req.params.id);

  res.json({
    success: true,
    message: 'Education entry updated successfully',
    data: updatedEducation
  });
});

// @desc    Delete education entry
// @route   DELETE /api/education/:id
// @access  Private
export const deleteEducation = asyncHandler(async (req, res) => {
  const education = await Education.getById(req.params.id);

  if (!education) {
    return res.status(404).json({
      success: false,
      message: 'Education entry not found'
    });
  }

  await Education.delete(req.params.id);

  res.json({
    success: true,
    message: 'Education entry deleted successfully'
  });
});

export default {
  getEducation,
  getEducationById,
  createEducation,
  updateEducation,
  deleteEducation
};
