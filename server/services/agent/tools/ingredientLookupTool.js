// Free, no API key, no rate limits — Wikipedia's public summary API.
// Good for unfamiliar additive/ingredient names (e.g. "E211").
const fetchIngredientInfo = async (ingredientName) => {
  try {
    const query = encodeURIComponent(ingredientName.trim());
    const response = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${query}`);

    if (!response.ok) {
      return { found: false, summary: null };
    }

    const data = await response.json();
    return { found: true, summary: data.extract || null };
  } catch (err) {
    return { found: false, summary: null, error: err.message };
  }
};

module.exports = { fetchIngredientInfo };