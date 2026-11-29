const mongoose = require("mongoose");

const feedbackSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    moduleId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Module",
      index: true,
    },

    rating: {
      type: Number,
      min: 1,
      max: 5,
    },

    comment: {
      type: String,
      maxlength: 1000,
      trim: true,
    },
  },

  {
    timestamps: true,
  }
);

feedbackSchema.index({
  userId: 1,
  moduleId: 1,
});

module.exports = mongoose.model(
  "Feedback",
  feedbackSchema
);
