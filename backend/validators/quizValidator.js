const { z } = require("zod");

const quizSubmissionSchema = z.object({
  answers: z
    .array(
      z.object({
        questionId: z.string().min(1, "Each answer must have a questionId."),
        selectedAnswer: z
          .number()
          .int("Each answer must have a numerical selectedAnswer index."),
      })
    )
    .min(1, "Answers array is required."),
});

module.exports = {
  quizSubmissionSchema,
  validateQuizSubmission: quizSubmissionSchema,
};
