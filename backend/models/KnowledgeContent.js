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

    sourceName: {
      type: String,
      trim: true,
    },

    sourceUrl: {
      type: String,
      trim: true,
    },

    translations: {
      hi: {
        title: String,
        summary: String,
        content: String,
        sourceName: String,
      },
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
