require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

// Only initialize if a key is provided - keeps the app working even
// if the user hasn't set up the optional AI insights feature yet.
const genAI = process.env.GEMINI_API_KEY
  ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
  : null;

async function generateContent(prompt) {
  if (!genAI) {
    throw new Error('GEMINI_API_KEY is not configured on the server');
  }
  const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });
  const result = await model.generateContent(prompt);
  return result.response.text();
}

module.exports = { generateContent };
