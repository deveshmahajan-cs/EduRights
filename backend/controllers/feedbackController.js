const asyncHandler = require("express-async-handler");
const { Feedback } = require("../models");

// @desc   Submit feedback for a module
// @route  POST /api/feedback
// @access Private
const submitFeedback = asyncHandler(async (req, res) => {
  const { moduleId, rating, comment } = req.body;

  const feedback = await Feedback.create({
    userId: req.user._id,
    moduleId,
    rating,
    comment,
  });

  res.status(201).json(feedback);
});

// @desc   Get current user's feedback
// @route  GET /api/feedback/my
// @access Private
const getMyFeedback = asyncHandler(async (req, res) => {
  const feedbackList = await Feedback.find({ userId: req.user._id })
    .populate("moduleId", "title topic translations")
    .sort({ createdAt: -1 });

  res.json(feedbackList);
});

module.exports = {
  submitFeedback,
  getMyFeedback,
};
