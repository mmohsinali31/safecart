const fs = require('fs');
const path = require('path');

const reference = JSON.parse(
  fs.readFileSync(path.join(__dirname, '../../data/allergenReference.json'), 'utf-8')
);

// Step A: split raw text into individual ingredient strings
const splitIntoIngredients = (rawText) => {
  let cleaned = rawText
    .replace(/ingredients?\s*:/gi, '')
    .replace(/اجزاء\s*:/g, '')
    .replace(/may contain traces of/gi, ',')
    .replace(/contains\s*:/gi, ',');

  const rawParts = cleaned.split(/[,،\n]+/);

  return rawParts
    .map((item) => item.trim())
    .filter((item) => item.length > 0 && item.length < 60);
};

// Step B: check one ingredient string against the reference data
const tagIngredient = (ingredientText) => {
  const lowerText = ingredientText.toLowerCase();
  const matchedAllergens = [];
  let diabeticRisk = false;

  for (const [allergenKey, allergenData] of Object.entries(reference.allergens)) {
    const isMatch = allergenData.keywords.some((keyword) =>
      lowerText.includes(keyword.toLowerCase())
    );
    if (isMatch) {
      matchedAllergens.push({ key: allergenKey, category: allergenData.category });
    }
  }

  const isSugarMatch = reference.diabeticRisk.highSugar.keywords.some((keyword) =>
    lowerText.includes(keyword.toLowerCase())
  );
  if (isSugarMatch) diabeticRisk = true;

  return {
    raw: ingredientText,
    allergens: matchedAllergens,
    diabeticRisk,
  };
};

// Step C: full pipeline — raw text in, tagged ingredient list out
const parseAndTagIngredients = (rawText) => {
  const ingredientStrings = splitIntoIngredients(rawText);
  return ingredientStrings.map(tagIngredient);
};

module.exports = { parseAndTagIngredients };