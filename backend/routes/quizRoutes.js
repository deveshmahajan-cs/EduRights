const express = require("express");
const router = express.Router();
const {
  submitQuiz,
  getQuizAttempts,
  createQuiz,
  updateQuiz,
} = require("../controllers/quizController");
const { protect } = require("../middleware/authMiddleware");
const { requireRole } = require("../middleware/roleMiddleware");
const { validate } = require("../middleware/validateMiddleware");
const { validateQuizSubmission } = require("../validators/quizValidator");

router.post("/:quizId/submit", protect, validate(validateQuizSubmission), submitQuiz);
router.get("/:quizId/attempts", protect, getQuizAttempts);
router.post("/", protect, requireRole("admin"), createQuiz);
router.put("/:quizId", protect, requireRole("admin"), updateQuiz);

module.exports = router;
