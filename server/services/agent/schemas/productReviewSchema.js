const { z } = require('zod');

const productReviewSchema = z.object({
  brandStatement: z.string(),
  reviewSentiment: z.enum(['positive', 'mixed', 'negative', 'insufficient data']),
  reviewHighlights: z.object({
    positive: z.array(z.string()),
    negative: z.array(z.string()),
  }),
  summary: z.string(),
  sources: z.array(z.object({ title: z.string(), url: z.string() })),
  confidence: z.enum(['high', 'medium', 'low']),
});

module.exports = { productReviewSchema };