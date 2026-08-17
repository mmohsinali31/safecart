const { parseAndTagIngredients } = require('./ingredientParserService');

const sampleText = `
Ingredients: Sugar, Wheat Flour, Milk Solids, Salt, Baking Soda,
Artificial Flavour. May contain traces of Peanuts and Tree Nuts.
`;

console.log(JSON.stringify(parseAndTagIngredients(sampleText), null, 2));