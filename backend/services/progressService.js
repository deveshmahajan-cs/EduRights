const { Progress, Level } = require("../models");

/**
 * Retrieves existing user progress for a module, or initializes a new progress
 * record with properly locked/unlocked initial levels.
 */
async function getOrCreateProgress(userId, moduleId) {
  let progress = await Progress.findOne({ userId, moduleId });
  if (progress) {
    return progress;
  }

  const allLevelsInModule = await Level.find({
    moduleId,
    isPublished: true,
  }).sort({ levelNumber: 1 });

  const initialLevels = allLevelsInModule.map((lvl) => ({
    levelId: lvl._id,
    levelNumber: lvl.levelNumber,
    score: 0,
    points: 0,
    bestQuizScore: 0,
    status: lvl.levelNumber === 1 ? "NOT_STARTED" : "LOCKED",
  }));

  progress = await Progress.create({
    userId,
    moduleId,
    currentLevel: 1,
    totalPoints: 0,
    moduleScore: 0,
    status: "NOT_STARTED",
    levels: initialLevels,
  });

  return progress;
}

module.exports = {
  getOrCreateProgress,
};
