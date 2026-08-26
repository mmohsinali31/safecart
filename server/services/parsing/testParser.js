const { parseAndTagIngredients } = require('./ingredientParserService');

const englishSample = `
Ingredients: Sugar, Wheat Flour, Milk Solids, Salt, Baking Soda,
Artificial Flavour. May contain traces of Peanuts and Tree Nuts.
`;

const urduSample = `اجزاء: چینی، دودھ، گندم`;

const cinnamonJoined = `اجزاء: دارچینی، لونگ`; // no space — the original bug
const cinnamonSpaced = `اجزاء: دار چینی، لونگ`; // WITH space — this run's real-world case

console.log('--- English sample ---');
console.log(JSON.stringify(parseAndTagIngredients(englishSample), null, 2));

console.log('\n--- Urdu sample (should detect sugar/milk/gluten) ---');
console.log(JSON.stringify(parseAndTagIngredients(urduSample), null, 2));

console.log('\n--- Cinnamon, joined (دارچینی) — should NOT flag diabeticRisk ---');
console.log(JSON.stringify(parseAndTagIngredients(cinnamonJoined), null, 2));

console.log('\n--- Cinnamon, spaced (دار چینی) — should ALSO NOT flag diabeticRisk ---');
console.log(JSON.stringify(parseAndTagIngredients(cinnamonSpaced), null, 2));