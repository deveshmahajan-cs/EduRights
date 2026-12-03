const { z } = require("zod");

const feedbackSchema = z
  .object({
    moduleId: z.string().optional(),
    rating: z
      .number()
      .int("Rating must be an integer between 1 and 5.")
      .min(1, "Rating must be an integer between 1 and 5.")
      .max(5, "Rating must be an integer between 1 and 5.")
      .optional(),
    comment: z.string().trim().max(1000).optional(),
  })
  .refine(
    (data) => data.rating !== undefined || (data.comment && data.comment.length > 0),
    {
      message: "Either a rating or a comment is required.",
    }
  );

module.exports = {
  feedbackSchema,
  validateFeedback: feedbackSchema,
};
