const { Badge, UserBadge, Progress, QuizAttempt } = require("../models");

/**
 * Evaluate all active badges for a user and award any new ones earned.
 */
async function evaluateAndAwardBadges({
  userId,
  score,
  pointsEarned,
  isCompleted,
  isModuleCompleted,
  progress,
}) {
  const activeBadges = await Badge.find({ isActive: true });
  const existingUserBadges = await UserBadge.find({ userId });
  const existingBadgeIds = new Set(
    existingUserBadges.map((ub) => ub.badgeId.toString())
  );

  const newlyEarned = [];
  const eligibleBadges = [];

  // Compute total user stats across all modules
  const allUserProgress = await Progress.find({ userId });
  const totalUserPoints = allUserProgress.reduce(
    (sum, p) => sum + (p.totalPoints || 0),
    0
  );
  const totalCompletedQuizzes = await QuizAttempt.countDocuments({
    userId,
    score: { $gte: 50 },
  });
  const totalCompletedModules = allUserProgress.filter(
    (p) => p.status === "COMPLETED"
  ).length;

  for (const badge of activeBadges) {
    if (existingBadgeIds.has(badge._id.toString())) {
      continue; // already earned
    }

    let isEligible = false;

    switch (badge.requirement.type) {
      case "PERFECT_SCORE":
        if (score === 100) {
          isEligible = true;
        }
        break;

      case "QUIZ_COMPLETION":
        if (totalCompletedQuizzes >= badge.requirement.value) {
          isEligible = true;
        }
        break;

      case "POINTS_REACHED":
        if (totalUserPoints >= badge.requirement.value) {
          isEligible = true;
        }
        break;

      case "LEVEL_REACHED":
        if (progress && progress.currentLevel >= badge.requirement.value) {
          isEligible = true;
        }
        break;

      case "MODULE_COMPLETION":
        if (totalCompletedModules >= badge.requirement.value) {
          isEligible = true;
        }
        break;

      default:
        break;
    }

    if (isEligible) {
      eligibleBadges.push(badge);
    }
  }

  if (eligibleBadges.length > 0) {
    const docsToInsert = eligibleBadges.map((b) => ({
      userId,
      badgeId: b._id,
      earnedAt: new Date(),
    }));

    try {
      const inserted = await UserBadge.insertMany(docsToInsert, { ordered: false });
      const insertedMap = new Map(inserted.map((ub) => [ub.badgeId.toString(), ub.earnedAt]));

      for (const b of eligibleBadges) {
        if (insertedMap.has(b._id.toString())) {
          newlyEarned.push({
            ...b.toObject(),
            earnedAt: insertedMap.get(b._id.toString()),
          });
        }
      }
    } catch (err) {
      // If duplicate key error occurs due to concurrent requests, collect successfully inserted ones
      const insertedDocs = err.insertedDocs || [];
      const insertedMap = new Map(insertedDocs.map((ub) => [ub.badgeId.toString(), ub.earnedAt]));

      for (const b of eligibleBadges) {
        if (insertedMap.has(b._id.toString())) {
          newlyEarned.push({
            ...b.toObject(),
            earnedAt: insertedMap.get(b._id.toString()),
          });
        }
      }

      if (err.code !== 11000 && (!err.writeErrors || err.writeErrors.some((e) => e.code !== 11000))) {
        console.error("Error bulk awarding badges:", err);
      }
    }
  }

  return newlyEarned;
}

module.exports = {
  evaluateAndAwardBadges,
};
