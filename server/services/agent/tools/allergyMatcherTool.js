// Deterministic — no AI here. Personalizes Day 3's general tagging
// to this specific user's actual stored profile.
const matchAgainstProfile = (parsedIngredients, userProfile) => {
  const userAllergies = (userProfile.allergies || []).map((a) => a.toLowerCase());

  const personalizedIngredients = [];
  const unknownIngredients = [];

  for (const item of parsedIngredients) {
    const hasLocalTag = item.allergens.length > 0 || item.diabeticRisk;

    if (!hasLocalTag) {
      unknownIngredients.push(item.raw);
      continue;
    }

    const relevantAllergens = item.allergens.filter((a) =>
      userAllergies.some((userAllergy) => a.category.includes(userAllergy) || userAllergy.includes(a.key))
    );

    personalizedIngredients.push({
      name: item.raw,
      matchedAllergens: item.allergens.map((a) => a.category),
      relevantToThisUser: relevantAllergens.length > 0,
      diabeticRisk: item.diabeticRisk,
      diabeticRelevant: item.diabeticRisk && userProfile.diabetic,
    });
  }

  return { personalizedIngredients, unknownIngredients };
};

module.exports = { matchAgainstProfile };