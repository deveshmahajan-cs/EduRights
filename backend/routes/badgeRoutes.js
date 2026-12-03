const express = require("express");
const router = express.Router();
const {
  getBadges,
  getMyBadges,
  createBadge,
} = require("../controllers/badgeController");
const { protect } = require("../middleware/authMiddleware");
const { requireRole } = require("../middleware/roleMiddleware");

router.get("/", getBadges);
router.get("/me", protect, getMyBadges);
router.post("/", protect, requireRole("admin"), createBadge);

module.exports = router;
