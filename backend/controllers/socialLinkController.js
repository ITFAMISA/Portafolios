import SocialLink from '../models/SocialLink.js';
import { asyncHandler } from '../middleware/errorHandler.js';

// @desc    Get all social links
// @route   GET /api/social-links
// @access  Public
export const getSocialLinks = asyncHandler(async (req, res) => {
  const links = await SocialLink.getAll();

  res.json({
    success: true,
    count: links.length,
    data: links
  });
});

// @desc    Get single social link
// @route   GET /api/social-links/:id
// @access  Public
export const getSocialLink = asyncHandler(async (req, res) => {
  const link = await SocialLink.getById(req.params.id);

  if (!link) {
    return res.status(404).json({
      success: false,
      message: 'Social link not found'
    });
  }

  res.json({
    success: true,
    data: link
  });
});

// @desc    Create social link
// @route   POST /api/social-links
// @access  Private
export const createSocialLink = asyncHandler(async (req, res) => {
  const linkId = await SocialLink.create(req.body);

  const link = await SocialLink.getById(linkId);

  res.status(201).json({
    success: true,
    message: 'Social link created successfully',
    data: link
  });
});

// @desc    Update social link
// @route   PUT /api/social-links/:id
// @access  Private
export const updateSocialLink = asyncHandler(async (req, res) => {
  const link = await SocialLink.getById(req.params.id);

  if (!link) {
    return res.status(404).json({
      success: false,
      message: 'Social link not found'
    });
  }

  await SocialLink.update(req.params.id, req.body);

  const updatedLink = await SocialLink.getById(req.params.id);

  res.json({
    success: true,
    message: 'Social link updated successfully',
    data: updatedLink
  });
});

// @desc    Delete social link
// @route   DELETE /api/social-links/:id
// @access  Private
export const deleteSocialLink = asyncHandler(async (req, res) => {
  const link = await SocialLink.getById(req.params.id);

  if (!link) {
    return res.status(404).json({
      success: false,
      message: 'Social link not found'
    });
  }

  await SocialLink.delete(req.params.id);

  res.json({
    success: true,
    message: 'Social link deleted successfully'
  });
});

export default {
  getSocialLinks,
  getSocialLink,
  createSocialLink,
  updateSocialLink,
  deleteSocialLink
};
