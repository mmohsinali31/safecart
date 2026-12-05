const { GoogleGenAI, Type } = require('@google/genai');
const { researchWeb } = require('./tools/productResearchTool');
const { buildReviewAggregationPrompt } = require('./prompts/reviewAggregationPrompt');
const { productReviewSchema } = require('./schemas/productReviewSchema');

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const researchTool = {
  name: 'researchWeb',
  description:
    'Search the web and get back page content. Use once for the brand\'s own description, and again with a different query for independent customer reviews.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      query: { type: Type.STRING, description: 'The search query' },
    },
    required: ['query'],
  },
};

const MAX_ITERATIONS = 5;

const runReviewAggregatorAgent = async (productName) => {
  const promptText = buildReviewAggregationPrompt(productName);

  let contents = [{ role: 'user', parts: [{ text: promptText }] }];
  const config = { tools: [{ functionDeclarations: [researchTool] }] };

  let response = await ai.models.generateContent({ model: 'gemini-2.5-flash', contents, config });
  let iterations = 0;

  while (response.functionCalls && response.functionCalls.length > 0 && iterations < MAX_ITERATIONS) {
    iterations++;
    const call = response.functionCalls[0];

    console.log('🔎 Agent researching:', call.args.query);
    const toolResult = await researchWeb(call.args.query);

    contents.push({ role: 'model', parts: [{ functionCall: call }] });
    contents.push({
      role: 'user',
      parts: [{ functionResponse: { name: call.name, response: { results: toolResult } } }],
    });

    response = await ai.models.generateContent({ model: 'gemini-2.5-flash', contents, config });
  }

  const rawOutput = response.text.trim().replace(/^```json\s*/i, '').replace(/```$/, '');

  let parsedJson;
  try {
    parsedJson = JSON.parse(rawOutput);
  } catch (err) {
    throw new Error('Agent did not return valid JSON: ' + rawOutput.slice(0, 200));
  }

  const validation = productReviewSchema.safeParse(parsedJson);
  if (!validation.success) {
    throw new Error('Agent output failed schema validation: ' + JSON.stringify(validation.error.issues));
  }

  return validation.data;
};

module.exports = { runReviewAggregatorAgent };