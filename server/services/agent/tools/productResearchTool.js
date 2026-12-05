const Exa = require('exa-js').default;

const exa = new Exa(process.env.EXA_API_KEY);

const researchWeb = async (query) => {
  try {
    const response = await exa.searchAndContents(query, {
      numResults: 4,
      text: { maxCharacters: 1500 },
    });

    return response.results.map((r) => ({
      title: r.title,
      url: r.url,
      text: r.text,
    }));
  } catch (err) {
    return { error: true, message: err.message };
  }
};

module.exports = { researchWeb };