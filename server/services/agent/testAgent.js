const { runAnalysisAgent } = require('./agentOrchestrator');
require('dotenv').config({ path: '../.env' }); // make sure your API key loads

const sampleParsedIngredients = [
  { raw: 'Milk Solids', allergens: [{ key: 'milk', category: 'dairy' }], diabeticRisk: false },
  { raw: 'Sodium Benzoate', allergens: [], diabeticRisk: false }, // unknown, should trigger lookup
];

const sampleUserProfile = { allergies: ['milk'], diabetic: false };

runAnalysisAgent(sampleParsedIngredients, sampleUserProfile)
  .then((result) => console.log(JSON.stringify(result, null, 2)))
  .catch((err) => console.error('AGENT ERROR:', err.message));