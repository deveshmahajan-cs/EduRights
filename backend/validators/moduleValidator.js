const { z } = require("zod");

const moduleSchema = z.object({
  title: z.string().trim().min(1, "Module title is required."),
  description: z.string().trim().min(1, "Module description is required."),
  topic: z.string().trim().min(1, "Module topic is required."),
  content: z.object({
    introduction: z.string().min(1, "Module content with introduction is required."),
    story: z.string().optional(),
    keyPoints: z.array(z.string()).optional(),
  }),
  language: z.string().optional(),
  order: z.number().optional(),
  isPublished: z.boolean().optional(),
});

module.exports = {
  moduleSchema,
  validateModule: moduleSchema,
};
