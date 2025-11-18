import Project from '../models/Project.js';
import { asyncHandler } from '../middleware/errorHandler.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// @desc    Get all projects
// @route   GET /api/projects
// @access  Public
export const getProjects = asyncHandler(async (req, res) => {
  const { category, is_featured, status } = req.query;

  const filters = {};
  if (category) filters.category = category;
  if (is_featured !== undefined) filters.is_featured = is_featured === 'true';
  if (status) filters.status = status;

  const projects = await Project.getAll(filters);

  res.json({
    success: true,
    count: projects.length,
    data: projects
  });
});

// @desc    Get single project
// @route   GET /api/projects/:id
// @access  Public
export const getProject = asyncHandler(async (req, res) => {
  const project = await Project.getById(req.params.id);

  if (!project) {
    return res.status(404).json({
      success: false,
      message: 'Project not found'
    });
  }

  res.json({
    success: true,
    data: project
  });
});

// @desc    Create project
// @route   POST /api/projects
// @access  Private
export const createProject = asyncHandler(async (req, res) => {
  const projectData = {
    ...req.body,
    featured_image: req.file ? `/uploads/projects/${req.file.filename}` : null
  };

  const projectId = await Project.create(projectData);

  const project = await Project.getById(projectId);

  res.status(201).json({
    success: true,
    message: 'Project created successfully',
    data: project
  });
});

// @desc    Update project
// @route   PUT /api/projects/:id
// @access  Private
export const updateProject = asyncHandler(async (req, res) => {
  const project = await Project.getById(req.params.id);

  if (!project) {
    return res.status(404).json({
      success: false,
      message: 'Project not found'
    });
  }

  const projectData = { ...req.body };

  // Handle new image upload
  if (req.file) {
    projectData.featured_image = `/uploads/projects/${req.file.filename}`;

    // Delete old image if exists
    if (project.featured_image) {
      const oldImagePath = path.join(__dirname, '..', project.featured_image);
      if (fs.existsSync(oldImagePath)) {
        fs.unlinkSync(oldImagePath);
      }
    }
  }

  await Project.update(req.params.id, projectData);

  const updatedProject = await Project.getById(req.params.id);

  res.json({
    success: true,
    message: 'Project updated successfully',
    data: updatedProject
  });
});

// @desc    Delete project
// @route   DELETE /api/projects/:id
// @access  Private
export const deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.getById(req.params.id);

  if (!project) {
    return res.status(404).json({
      success: false,
      message: 'Project not found'
    });
  }

  // Delete featured image
  if (project.featured_image) {
    const imagePath = path.join(__dirname, '..', project.featured_image);
    if (fs.existsSync(imagePath)) {
      fs.unlinkSync(imagePath);
    }
  }

  // Delete project images
  if (project.images && project.images.length > 0) {
    project.images.forEach(img => {
      const imgPath = path.join(__dirname, '..', img.image_url);
      if (fs.existsSync(imgPath)) {
        fs.unlinkSync(imgPath);
      }
    });
  }

  await Project.delete(req.params.id);

  res.json({
    success: true,
    message: 'Project deleted successfully'
  });
});

// @desc    Add image to project
// @route   POST /api/projects/:id/images
// @access  Private
export const addProjectImage = asyncHandler(async (req, res) => {
  const project = await Project.getById(req.params.id);

  if (!project) {
    return res.status(404).json({
      success: false,
      message: 'Project not found'
    });
  }

  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: 'No image file provided'
    });
  }

  const imageUrl = `/uploads/projects/${req.file.filename}`;
  const { caption, order } = req.body;

  const imageId = await Project.addImage(req.params.id, imageUrl, caption, order || 0);

  res.status(201).json({
    success: true,
    message: 'Image added successfully',
    data: {
      id: imageId,
      image_url: imageUrl,
      image_caption: caption,
      order_position: order || 0
    }
  });
});

// @desc    Get project categories
// @route   GET /api/projects/categories
// @access  Public
export const getCategories = asyncHandler(async (req, res) => {
  const categories = await Project.getCategories();

  res.json({
    success: true,
    data: categories
  });
});

export default {
  getProjects,
  getProject,
  createProject,
  updateProject,
  deleteProject,
  addProjectImage,
  getCategories
};
