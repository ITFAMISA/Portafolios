import Technology from '../models/Technology.js';
import { asyncHandler } from '../middleware/errorHandler.js';

// @desc    Get all technologies
// @route   GET /api/technologies
// @access  Public
export const getTechnologies = asyncHandler(async (req, res) => {
  const { category, grouped } = req.query;

  let data;

  if (grouped === 'true') {
    data = await Technology.getGroupedByCategory();
  } else {
    data = await Technology.getAll(category);
  }

  res.json({
    success: true,
    count: Array.isArray(data) ? data.length : Object.keys(data).length,
    data
  });
});

// @desc    Get single technology
// @route   GET /api/technologies/:id
// @access  Public
export const getTechnology = asyncHandler(async (req, res) => {
  const technology = await Technology.getById(req.params.id);

  if (!technology) {
    return res.status(404).json({
      success: false,
      message: 'Technology not found'
    });
  }

  res.json({
    success: true,
    data: technology
  });
});

// @desc    Create technology
// @route   POST /api/technologies
// @access  Private
export const createTechnology = asyncHandler(async (req, res) => {
  const technologyId = await Technology.create(req.body);

  const technology = await Technology.getById(technologyId);

  res.status(201).json({
    success: true,
    message: 'Technology created successfully',
    data: technology
  });
});

// @desc    Update technology
// @route   PUT /api/technologies/:id
// @access  Private
export const updateTechnology = asyncHandler(async (req, res) => {
  const technology = await Technology.getById(req.params.id);

  if (!technology) {
    return res.status(404).json({
      success: false,
      message: 'Technology not found'
    });
  }

  await Technology.update(req.params.id, req.body);

  const updatedTechnology = await Technology.getById(req.params.id);

  res.json({
    success: true,
    message: 'Technology updated successfully',
    data: updatedTechnology
  });
});

// @desc    Delete technology
// @route   DELETE /api/technologies/:id
// @access  Private
export const deleteTechnology = asyncHandler(async (req, res) => {
  const technology = await Technology.getById(req.params.id);

  if (!technology) {
    return res.status(404).json({
      success: false,
      message: 'Technology not found'
    });
  }

  await Technology.delete(req.params.id);

  res.json({
    success: true,
    message: 'Technology deleted successfully'
  });
});

export default {
  getTechnologies,
  getTechnology,
  createTechnology,
  updateTechnology,
  deleteTechnology
};
