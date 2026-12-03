const express = require("express");
const router = express.Router();
const {
  submitFeedback,
  getMyFeedback,
} = require("../controllers/feedbackController");
const { protect } = require("../middleware/authMiddleware");
const { validate } = require("../middleware/validateMiddleware");
const { validateFeedback } = require("../validators/feedbackValidator");

router.post("/", protect, validate(validateFeedback), submitFeedback);
router.get("/my", protect, getMyFeedback);

module.exports = router;
