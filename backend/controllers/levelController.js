const asyncHandler = require("express-async-handler");
const { Level } = require("../models");

// @desc   Get all published levels for a module
// @route  GET /api/modules/:moduleId/levels
// @access Public (or Private)
const getLevelsByModule = asyncHandler(async (req, res) => {
  const levels = await Level.find({
    moduleId: req.params.moduleId,
    isPublished: true,
  }).sort({ levelNumber: 1 });
  res.json(levels);
});

// @desc   Get single level details
// @route  GET /api/levels/:levelId
// @access Public (or Private)
const getLevelById = asyncHandler(async (req, res) => {
  const level = await Level.findById(req.params.levelId);
  if (!level) {
    return res.status(404).json({ message: "Level not found" });
  }
  res.json(level);
});

// @desc   Create level (Admin)
// @route  POST /api/levels
// @access Private (Admin)
const createLevel = asyncHandler(async (req, res) => {
  const level = await Level.create(req.body);
  res.status(201).json(level);
});

// @desc   Update level (Admin)
// @route  PUT /api/levels/:levelId
// @access Private (Admin)
const updateLevel = asyncHandler(async (req, res) => {
  const level = await Level.findByIdAndUpdate(
    req.params.levelId,
    req.body,
    { new: true, runValidators: true }
  );
  if (!level) {
    return res.status(404).json({ message: "Level not found" });
  }
  res.json(level);
});

// @desc   Delete level (Admin)
// @route  DELETE /api/levels/:levelId
// @access Private (Admin)
const deleteLevel = asyncHandler(async (req, res) => {
  const level = await Level.findByIdAndDelete(req.params.levelId);
  if (!level) {
    return res.status(404).json({ message: "Level not found" });
  }
  res.json({ message: "Level removed" });
});

module.exports = {
  getLevelsByModule,
  getLevelById,
  createLevel,
  updateLevel,
  deleteLevel,
};
