require('dotenv').config(); // standalone script — needs its own env load, unlike controllers
const { runAnalysisAgent } = require('./agentOrchestrator');

// Test A: forces a real allergy match — proves personalization works
const testAllergyMatch = async () => {
  console.log('\n=== TEST A: Milk allergy should trigger unsafe ===');

  const parsedIngredients = [
    { raw: 'Milk Solids', allergens: [{ key: 'milk', category: 'dairy' }], diabeticRisk: false },
    { raw: 'Sugar', allergens: [], diabeticRisk: true },
    { raw: 'Salt', allergens: [], diabeticRisk: false },
  ];

  const userProfile = { allergies: ['milk'], diabetic: false };

  const verdict = await runAnalysisAgent(parsedIngredients, userProfile);
  console.log(JSON.stringify(verdict, null, 2));
};

// Test B: an unrecognized additive — should push the agent to call the lookup tool
const testToolCall = async () => {
  console.log('\n=== TEST B: Unknown additive should trigger a tool call ===');

  const parsedIngredients = [
    { raw: 'Sodium Benzoate', allergens: [], diabeticRisk: false }, // not in your reference.json — genuinely unknown
    { raw: 'Water', allergens: [], diabeticRisk: false },
  ];

  const userProfile = { allergies: ['milk'], diabetic: false };

  const verdict = await runAnalysisAgent(parsedIngredients, userProfile);
  console.log(JSON.stringify(verdict, null, 2));
};

const run = async () => {
  await testAllergyMatch();
  await testToolCall();
};

run();