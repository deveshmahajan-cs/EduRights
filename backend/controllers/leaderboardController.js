const asyncHandler = require("express-async-handler");
const leaderboardService = require("../services/leaderboardService");

// @desc   Get derived global leaderboard
// @route  GET /api/leaderboard
// @access Public (or Private)
const getLeaderboard = asyncHandler(async (req, res) => {
  const limit = parseInt(req.query.limit, 10) || 100;
  const leaderboard = await leaderboardService.getLeaderboard(limit);
  res.json(leaderboard);
});

module.exports = {
  getLeaderboard,
};
