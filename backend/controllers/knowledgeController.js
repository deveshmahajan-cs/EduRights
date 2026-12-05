const asyncHandler = require("express-async-handler");
const { KnowledgeContent } = require("../models");

// @desc   Get published knowledge content (Articles, FAQs, Cases)
// @route  GET /api/knowledge
// @access Public (or Private)
const getKnowledgeContent = asyncHandler(async (req, res) => {
  const filter = { isPublished: true };
  if (req.query.type) {
    filter.type = req.query.type.toUpperCase();
  }
  if (req.query.moduleId) {
    filter.relatedModuleId = req.query.moduleId;
  }

  const items = await KnowledgeContent.find(filter)
    .populate("relatedModuleId", "title topic translations")
    .sort({ createdAt: -1 });

  res.json(items);
});

// @desc   Get single knowledge item
// @route  GET /api/knowledge/:id
// @access Public (or Private)
const getKnowledgeItemById = asyncHandler(async (req, res) => {
  const item = await KnowledgeContent.findById(req.params.id).populate(
    "relatedModuleId",
    "title topic translations"
  );
  if (!item) {
    return res.status(404).json({ message: "Knowledge content not found" });
  }
  res.json(item);
});

// @desc   Create knowledge content (Admin)
// @route  POST /api/knowledge
// @access Private (Admin)
const createKnowledgeItem = asyncHandler(async (req, res) => {
  const item = await KnowledgeContent.create(req.body);
  res.status(201).json(item);
});

module.exports = {
  getKnowledgeContent,
  getKnowledgeItemById,
  createKnowledgeItem,
};
