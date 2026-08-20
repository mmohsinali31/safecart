const { z } = require('zod');

const ingredientVerdictSchema = z.object({
  name: z.string(),
  status: z.enum(['safe', 'caution', 'unsafe']),
  reason: z.string(),
});

const analysisVerdictSchema = z.object({
  overallVerdict: z.enum(['safe', 'caution', 'unsafe']),
  confidence: z.enum(['high', 'medium', 'low']),
  ingredients: z.array(ingredientVerdictSchema),
  notes: z.string().optional(),
});

module.exports = { analysisVerdictSchema };