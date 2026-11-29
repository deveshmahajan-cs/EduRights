const mongoose = require("mongoose");

const knowledgeContentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    type: {
      type: String,

      enum: [
        "ARTICLE",
        "FAQ",
        "CASE",
      ],

      required: true,
    },

    summary: {
      type: String,
    },

    content: {
      type: String,
      required: true,
    },

    language: {
      type: String,
      default: "en",
    },

    relatedModuleId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Module",
    },

    isPublished: {
      type: Boolean,
      default: false,
    },
  },

  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "KnowledgeContent",
  knowledgeContentSchema
);
