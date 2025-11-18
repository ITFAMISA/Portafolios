import PersonalInfo from '../models/PersonalInfo.js';
import { asyncHandler } from '../middleware/errorHandler.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// @desc    Get personal info
// @route   GET /api/personal-info
// @access  Public
export const getPersonalInfo = asyncHandler(async (req, res) => {
  const info = await PersonalInfo.get();

  if (!info) {
    return res.status(404).json({
      success: false,
      message: 'Personal info not found'
    });
  }

  res.json({
    success: true,
    data: info
  });
});

// @desc    Update personal info
// @route   PUT /api/personal-info
// @access  Private
export const updatePersonalInfo = asyncHandler(async (req, res) => {
  const infoData = { ...req.body };

  // Handle profile image upload
  if (req.file) {
    infoData.profile_image = `/uploads/profile/${req.file.filename}`;

    // Delete old image if exists
    const existing = await PersonalInfo.get();
    if (existing && existing.profile_image) {
      const oldImagePath = path.join(__dirname, '..', existing.profile_image);
      if (fs.existsSync(oldImagePath)) {
        fs.unlinkSync(oldImagePath);
      }
    }
  }

  await PersonalInfo.upsert(infoData);

  const updatedInfo = await PersonalInfo.get();

  res.json({
    success: true,
    message: 'Personal info updated successfully',
    data: updatedInfo
  });
});

export default {
  getPersonalInfo,
  updatePersonalInfo
};
