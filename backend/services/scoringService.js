/**
 * Calculate normalized level score.
 *
 * Example:
 * 70 / 80 = 87.5%
 */
function calculateLevelScore(pointsEarned, totalPoints) {
  if (totalPoints <= 0) {
    return 0;
  }

  return Number(
    ((pointsEarned / totalPoints) * 100).toFixed(2)
  );
}

/**
 * Calculate module score.
 *
 * Every level has equal weight.
 * Uncompleted levels should have score = 0.
 *
 * Example:
 * [100, 100, 75]
 * = 91.67
 */
function calculateModuleScore(levels) {
  if (!levels || levels.length === 0) {
    return 0;
  }

  const totalScore = levels.reduce(
    (sum, level) => sum + (level.score || 0),
    0
  );

  return Number(
    (totalScore / levels.length).toFixed(2)
  );
}

/**
 * Calculate overall leaderboard score.
 *
 * Each module contributes its normalized module score.
 */
function calculateOverallScore(progressRecords) {
  if (!progressRecords || progressRecords.length === 0) {
    return 0;
  }

  const total = progressRecords.reduce(
    (sum, progress) => sum + (progress.moduleScore || 0),
    0
  );

  return Number(total.toFixed(2));
}

/**
 * Average performance across completed modules.
 */
function calculateAveragePerformance(progressRecords) {
  if (!progressRecords || progressRecords.length === 0) {
    return 0;
  }

  const total = progressRecords.reduce(
    (sum, progress) => sum + (progress.moduleScore || 0),
    0
  );

  return Number(
    (total / progressRecords.length).toFixed(2)
  );
}

/**
 * Determine whether the next level can be unlocked.
 * Score threshold defaults to 50.
 */
function canUnlockNextLevel(score, minimumScore = 50) {
  return score >= minimumScore;
}

module.exports = {
  calculateLevelScore,
  calculateModuleScore,
  calculateOverallScore,
  calculateAveragePerformance,
  canUnlockNextLevel,
};
