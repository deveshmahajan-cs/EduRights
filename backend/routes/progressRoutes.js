const express = require("express");
const router = express.Router();
const {
  getMyProgress,
  getModuleProgress,
} = require("../controllers/progressController");
const { protect } = require("../middleware/authMiddleware");

router.get("/", protect, getMyProgress);
router.get("/:moduleId", protect, getModuleProgress);

module.exports = router;
