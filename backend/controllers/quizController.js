const asyncHandler = require("express-async-handler");
const { Quiz, QuizAttempt } = require("../models");
const gamificationService = require("../services/gamificationService");

// @desc   Get quiz for a level (correctAnswer excluded by default via schema select: false)
// @route  GET /api/levels/:levelId/quiz
// @access Private
const getQuizByLevel = asyncHandler(async (req, res) => {
  let query = Quiz.findOne({
    levelId: req.params.levelId,
    isPublished: true,
  });

  // Admins can inspect correct answers if requested
  if (req.user && req.user.role === "admin") {
    query = query.select("+questions.correctAnswer");
  }

  const quiz = await query;
  if (!quiz) {
    return res.status(404).json({ message: "No active quiz found for this level" });
  }

  res.json(quiz);
});

// @desc   Submit quiz answers
// @route  POST /api/quizzes/:quizId/submit
// @access Private
const submitQuiz = asyncHandler(async (req, res) => {
  const { answers } = req.body;

  // Explicitly select hidden correctAnswer field for evaluation engine
  const quiz = await Quiz.findById(req.params.quizId).select("+questions.correctAnswer");

  if (!quiz) {
    return res.status(404).json({ message: "Quiz not found" });
  }

  const result = await gamificationService.processQuizSubmission({
    userId: req.user._id,
    quiz,
    answers,
  });

  res.json(result);
});

// @desc   Get user's past attempts for a quiz
// @route  GET /api/quizzes/:quizId/attempts
// @access Private
const getQuizAttempts = asyncHandler(async (req, res) => {
  const attempts = await QuizAttempt.find({
    userId: req.user._id,
    quizId: req.params.quizId,
  }).sort({ completedAt: -1 });

  res.json(attempts);
});

// @desc   Create quiz (Admin)
// @route  POST /api/quizzes
// @access Private (Admin)
const createQuiz = asyncHandler(async (req, res) => {
  const quiz = await Quiz.create(req.body);
  res.status(201).json(quiz);
});

// @desc   Update quiz (Admin)
// @route  PUT /api/quizzes/:quizId
// @access Private (Admin)
const updateQuiz = asyncHandler(async (req, res) => {
  const quiz = await Quiz.findByIdAndUpdate(
    req.params.quizId,
    req.body,
    { new: true, runValidators: true }
  );
  if (!quiz) {
    return res.status(404).json({ message: "Quiz not found" });
  }
  res.json(quiz);
});

module.exports = {
  getQuizByLevel,
  submitQuiz,
  getQuizAttempts,
  createQuiz,
  updateQuiz,
};
