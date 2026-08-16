const { GoogleGenerativeAI } = require('@google/generative-ai');
const fs = require('fs');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const MIME_TYPES = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
};

const extractIngredientsViaGemini = async (imagePath) => {
  const path = require('path');
  const ext = path.extname(imagePath).toLowerCase();
  const mimeType = MIME_TYPES[ext];

  if (!mimeType) {
    throw new Error(`Unsupported image type: ${ext}`);
  }

  const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

  const imageBuffer = fs.readFileSync(imagePath);
  const base64Image = imageBuffer.toString('base64');

  const prompt = `You are reading a photo of a product ingredients label (English and/or Urdu). Extract the text exactly as printed, reading naturally in order. Return ONLY the raw extracted text — no commentary, no formatting, no markdown.`;

  const result = await model.generateContent([
    { inlineData: { data: base64Image, mimeType } },
    prompt,
  ]);

  const rawText = result.response.text();

  fs.unlinkSync(imagePath); // clean up temp upload

  return rawText;
};

module.exports = { extractIngredientsViaGemini };