const express = require("express");
const router = express.Router();
const {
  getKnowledgeContent,
  getKnowledgeItemById,
  createKnowledgeItem,
} = require("../controllers/knowledgeController");
const { protect } = require("../middleware/authMiddleware");
const { requireRole } = require("../middleware/roleMiddleware");

router.get("/", getKnowledgeContent);
router.get("/:id", getKnowledgeItemById);
router.post("/", protect, requireRole("admin"), createKnowledgeItem);

module.exports = router;
