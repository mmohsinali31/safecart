const { GoogleGenAI, Type } = require('@google/genai');
const { matchAgainstProfile } = require('./tools/allergyMatcherTool');
const { fetchIngredientInfo } = require('./tools/ingredientLookupTool');
const { buildAnalysisPrompt } = require('./prompts/analysisPrompt');
const { analysisVerdictSchema } = require('./schemas/verdictSchema');

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// describe the tool to Gemini so IT can decide when to call it
const lookupTool = {
  name: 'lookupIngredientInfo',
  description:
    'Look up a general-knowledge summary of an unfamiliar food ingredient or additive (e.g. an E-number) to help decide if it is a known allergen or health risk.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      ingredientName: { type: Type.STRING, description: 'The exact ingredient name to look up' },
    },
    required: ['ingredientName'],
  },
};

const MAX_ITERATIONS = 6; // safety cap — never let the loop run forever

const runAnalysisAgent = async (parsedIngredients, userProfile) => {
  const { personalizedIngredients, unknownIngredients } = matchAgainstProfile(
    parsedIngredients,
    userProfile
  );

  const promptText = buildAnalysisPrompt(personalizedIngredients, unknownIngredients, userProfile);

  let contents = [{ role: 'user', parts: [{ text: promptText }] }];
  const config = { tools: [{ functionDeclarations: [lookupTool] }] };

  let response = await ai.models.generateContent({ model: 'gemini-2.5-flash', contents, config });
  let iterations = 0;

  // THE AGENT LOOP: while the model keeps asking to call the tool, call it and feed the result back
  while (response.functionCalls && response.functionCalls.length > 0 && iterations < MAX_ITERATIONS) {
    iterations++;
    const call = response.functionCalls[0];
    console.log('🔧 Agent called tool:', call.name, 'with args:', call.args);

    const toolResult = await fetchIngredientInfo(call.args.ingredientName);

    // record what the model asked for, and what we're giving back
    contents.push({ role: 'model', parts: [{ functionCall: call }] });
    contents.push({
      role: 'user',
      parts: [{ functionResponse: { name: call.name, response: toolResult } }],
    });

    response = await ai.models.generateContent({ model: 'gemini-2.5-flash', contents, config });
  }

  // parse and VALIDATE before trusting it
  const rawOutput = response.text.trim().replace(/^```json\s*/i, '').replace(/```$/, '');

  let parsedJson;
  try {
    parsedJson = JSON.parse(rawOutput);
  } catch (err) {
    throw new Error('Agent did not return valid JSON: ' + rawOutput.slice(0, 200));
  }

  const validation = analysisVerdictSchema.safeParse(parsedJson);
  if (!validation.success) {
    throw new Error('Agent output failed schema validation: ' + JSON.stringify(validation.error.issues));
  }

  return validation.data; // guaranteed to match your exact schema from here on
};

module.exports = { runAnalysisAgent };