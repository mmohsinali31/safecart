const fs = require('fs');
const path = require('path');

const reference = JSON.parse(
  fs.readFileSync(path.join(__dirname, '../../data/allergenReference.json'), 'utf-8')
);

const isUrduText = (str) => /[\u0600-\u06FF]/.test(str);

// Urdu words are space-separated even though letters within a word are visually joined,
// so exact token matching avoids false positives like "چینی" (sugar) matching inside
// "دارچینی" (cinnamon) — two unrelated words that happen to share letters.
// English keeps substring matching on purpose, so compounds like "buttermilk" still
// correctly match "milk" even though it's not a separately listed keyword.
const containsKeyword = (text, keyword) => {
  const lowerKeyword = keyword.toLowerCase();

  if (isUrduText(keyword)) {
    const tokens = text.split(/\s+/).filter(Boolean);
    return tokens.includes(lowerKeyword);
  }

  return text.includes(lowerKeyword);
};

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
      containsKeyword(lowerText, keyword)
    );
    if (isMatch) {
      matchedAllergens.push({ key: allergenKey, category: allergenData.category });
    }
  }

  const isSugarMatch = reference.diabeticRisk.highSugar.keywords.some((keyword) =>
    containsKeyword(lowerText, keyword)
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