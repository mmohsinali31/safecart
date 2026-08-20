const { parseAndTagIngredients } = require('./ingredientParserService');

const englishSample = `
Ingredients: Sugar, Wheat Flour, Milk Solids, Salt, Baking Soda,
Artificial Flavour. May contain traces of Peanuts and Tree Nuts.
`;

const urduSample = `اجزاء: چینی، دودھ، گندم`; // sugar, milk, wheat — each a standalone word

const cinnamonSample = `اجزاء: دارچینی، لونگ`; // cinnamon, clove — should NOT trigger sugar

console.log('--- English sample ---');
console.log(JSON.stringify(parseAndTagIngredients(englishSample), null, 2));

console.log('\n--- Urdu sample (should detect sugar/milk/gluten) ---');
console.log(JSON.stringify(parseAndTagIngredients(urduSample), null, 2));

console.log('\n--- Cinnamon sample (should NOT flag diabeticRisk) ---');
console.log(JSON.stringify(parseAndTagIngredients(cinnamonSample), null, 2));