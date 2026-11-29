const { Progress } = require("../models");

/**
 * Calculates dynamic leaderboard rankings from Progress records,
 * normalizing score contributions and joining basic user display info.
 */
async function getLeaderboard(limit = 100) {
  const leaderboard = await Progress.aggregate([
    {
      $group: {
        _id: "$userId",
        overallScore: {
          $sum: "$moduleScore",
        },
        totalPoints: {
          $sum: "$totalPoints",
        },
        modulesCompleted: {
          $sum: {
            $cond: [{ $eq: ["$status", "COMPLETED"] }, 1, 0],
          },
        },
        modulesInProgress: {
          $sum: {
            $cond: [{ $eq: ["$status", "IN_PROGRESS"] }, 1, 0],
          },
        },
      },
    },
    {
      $lookup: {
        from: "users",
        localField: "_id",
        foreignField: "_id",
        as: "userInfo",
      },
    },
    {
      $unwind: "$userInfo",
    },
    {
      // Protect sensitive fields (exclude passwordHash, email if required)
      $project: {
        _id: 1,
        name: "$userInfo.name",
        role: "$userInfo.role",
        overallScore: { $round: ["$overallScore", 2] },
        totalPoints: 1,
        modulesCompleted: 1,
        modulesInProgress: 1,
      },
    },
    {
      $sort: {
        overallScore: -1,
        totalPoints: -1,
        modulesCompleted: -1,
      },
    },
    {
      $limit: limit,
    },
  ]);

  // Add rank index
  return leaderboard.map((entry, index) => ({
    rank: index + 1,
    ...entry,
  }));
}

module.exports = {
  getLeaderboard,
};
