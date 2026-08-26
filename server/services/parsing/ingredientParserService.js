const fs = require('fs');
const path = require('path');

const reference = JSON.parse(
  fs.readFileSync(path.join(__dirname, '../../data/allergenReference.json'), 'utf-8')
);

const isUrduText = (str) => /[\u0600-\u06FF]/.test(str);
const normalizeSpaces = (str) => str.replace(/\s+/g, '');

// Urdu words are space-separated even though letters within a word are visually joined,
// so exact token matching avoids false positives like "چینی" (sugar) matching inside
// "دارچینی" (cinnamon). But OCR output isn't perfectly consistent call-to-call — it can
// insert a stray space inside a compound word ("دار چینی" instead of "دارچینی"), which
// would otherwise re-create the same false positive via a different path. The exceptions
// list catches known compounds regardless of whether OCR joined or split them, by comparing
// with all whitespace stripped from both sides.
const containsKeyword = (text, keyword, exceptions = []) => {
  const lowerKeyword = keyword.toLowerCase();

  if (isUrduText(keyword)) {
    const normalizedText = normalizeSpaces(text);
    const isKnownException = exceptions.some(
      (exception) => normalizedText === normalizeSpaces(exception.toLowerCase())
    );
    if (isKnownException) return false;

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
      containsKeyword(lowerText, keyword, allergenData.exceptions)
    );
    if (isMatch) {
      matchedAllergens.push({ key: allergenKey, category: allergenData.category });
    }
  }

  const isSugarMatch = reference.diabeticRisk.highSugar.keywords.some((keyword) =>
    containsKeyword(lowerText, keyword, reference.diabeticRisk.highSugar.exceptions)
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