const asyncHandler = require("express-async-handler");
const { Badge, UserBadge } = require("../models");

// @desc   Get all active badges
// @route  GET /api/badges
// @access Public (or Private)
const getBadges = asyncHandler(async (req, res) => {
  const badges = await Badge.find({ isActive: true });
  res.json(badges);
});

// @desc   Get badges earned by current user
// @route  GET /api/badges/me
// @access Private
const getMyBadges = asyncHandler(async (req, res) => {
  const userBadges = await UserBadge.find({ userId: req.user._id })
    .populate("badgeId")
    .sort({ earnedAt: -1 });

  const formatted = userBadges.map((ub) => ({
    _id: ub._id,
    earnedAt: ub.earnedAt,
    badge: ub.badgeId,
  }));

  res.json(formatted);
});

// @desc   Create badge (Admin)
// @route  POST /api/badges
// @access Private (Admin)
const createBadge = asyncHandler(async (req, res) => {
  const badge = await Badge.create(req.body);
  res.status(201).json(badge);
});

module.exports = {
  getBadges,
  getMyBadges,
  createBadge,
};
