const express = require("express");
const router = express.Router();
const {
  getLevelsByModule,
  getLevelById,
  createLevel,
  updateLevel,
  deleteLevel,
} = require("../controllers/levelController");
const { getQuizByLevel } = require("../controllers/quizController");
const { protect } = require("../middleware/authMiddleware");
const { requireRole } = require("../middleware/roleMiddleware");

router.get("/modules/:moduleId/levels", getLevelsByModule);
router.get("/:levelId", getLevelById);
router.get("/:levelId/quiz", protect, getQuizByLevel);
router.post("/", protect, requireRole("admin"), createLevel);
router.put("/:levelId", protect, requireRole("admin"), updateLevel);
router.delete("/:levelId", protect, requireRole("admin"), deleteLevel);

module.exports = router;
