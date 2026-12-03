const { QuizAttempt, Level } = require("../models");
const scoringService = require("./scoringService");
const badgeService = require("./badgeService");
const progressService = require("./progressService");
const gamificationConfig = require("../config/gamification");

/**
 * Processes a submitted quiz attempt, updates or creates user Progress,
 * calculates level & module scores, unlocks the next level if qualified,
 * and checks for newly earned badges.
 */
async function processQuizSubmission({ userId, quiz, answers }) {
  const { _id: quizId, moduleId, levelId, questions, passingScore = 50 } = quiz;

  let pointsEarned = 0;
  const totalPoints = questions.length * gamificationConfig.pointsPerCorrectAnswer;
  const evaluatedAnswers = [];

  // Algorithmic optimization: O(M) Map construction for O(1) lookup per question
  const answerMap = new Map(
    answers.map((a) => [a.questionId.toString(), a.selectedAnswer])
  );

  // Evaluate each question O(N)
  for (const q of questions) {
    const qIdStr = q._id.toString();
    const selectedAnswer = answerMap.has(qIdStr) ? answerMap.get(qIdStr) : -1;
    const isCorrect = selectedAnswer === q.correctAnswer;

    if (isCorrect) {
      pointsEarned += gamificationConfig.pointsPerCorrectAnswer;
    }

    evaluatedAnswers.push({
      questionId: q._id,
      selectedAnswer,
      isCorrect,
    });
  }

  // Calculate normalized level score (0 - 100)
  const score = scoringService.calculateLevelScore(pointsEarned, totalPoints);

  // Count past attempts
  const pastAttemptsCount = await QuizAttempt.countDocuments({ userId, quizId });
  const attemptNumber = pastAttemptsCount + 1;

  // Award points on first attempt only
  const pointsAwarded = attemptNumber === 1;

  // Record Quiz Attempt
  const attempt = await QuizAttempt.create({
    userId,
    quizId,
    levelId,
    moduleId,
    answers: evaluatedAnswers,
    score,
    totalPoints,
    pointsEarned,
    attemptNumber,
    pointsAwarded,
    completedAt: new Date(),
  });

  // Fetch or initialize Progress using shared progressService
  const progress = await progressService.getOrCreateProgress(userId, moduleId);

  const allLevelsInModule = await Level.find({
    moduleId,
    isPublished: true,
  }).sort({ levelNumber: 1 });

  // Update target level in progress
  const targetLevelIndex = progress.levels.findIndex(
    (lvl) => lvl.levelId.toString() === levelId.toString()
  );

  const currentLevelDoc = allLevelsInModule.find(
    (l) => l._id.toString() === levelId.toString()
  );
  const currentLevelNum = currentLevelDoc ? currentLevelDoc.levelNumber : 1;

  if (targetLevelIndex !== -1) {
    const lvlProgress = progress.levels[targetLevelIndex];
    lvlProgress.bestQuizScore = Math.max(lvlProgress.bestQuizScore || 0, score);
    lvlProgress.lastAccessedAt = new Date();

    if (pointsAwarded) {
      lvlProgress.points = pointsEarned;
      lvlProgress.score = score;
    } else {
      // Best score updates
      if (score > lvlProgress.score) {
        lvlProgress.score = score;
      }
    }

    if (scoringService.canUnlockNextLevel(score, passingScore)) {
      lvlProgress.status = "COMPLETED";
      lvlProgress.completedAt = lvlProgress.completedAt || new Date();

      // Unlock next level if present
      const nextLevelIndex = progress.levels.findIndex(
        (lvl) => lvl.levelNumber === currentLevelNum + 1
      );
      if (nextLevelIndex !== -1 && progress.levels[nextLevelIndex].status === "LOCKED") {
        progress.levels[nextLevelIndex].status = "NOT_STARTED";
      }

      // Update currentLevel tracker
      if (progress.currentLevel <= currentLevelNum) {
        progress.currentLevel = Math.min(
          currentLevelNum + 1,
          allLevelsInModule.length
        );
      }
    } else if (lvlProgress.status !== "COMPLETED") {
      lvlProgress.status = "IN_PROGRESS";
    }
  }

  // Re-calculate module-level totals
  progress.totalPoints = progress.levels.reduce((acc, l) => acc + (l.points || 0), 0);
  progress.moduleScore = scoringService.calculateModuleScore(progress.levels);

  const allCompleted = progress.levels.every((l) => l.status === "COMPLETED");
  if (allCompleted) {
    progress.status = "COMPLETED";
  } else {
    progress.status = "IN_PROGRESS";
  }

  await progress.save();

  // Check for badge awards
  const newBadges = await badgeService.evaluateAndAwardBadges({
    userId,
    score,
    pointsEarned,
    isCompleted: targetLevelIndex !== -1 && progress.levels[targetLevelIndex].status === "COMPLETED",
    isModuleCompleted: progress.status === "COMPLETED",
    progress,
  });

  return {
    attempt,
    score,
    pointsEarned,
    pointsAwarded,
    passed: score >= passingScore,
    progress,
    newBadges,
  };
}

module.exports = {
  processQuizSubmission,
};
