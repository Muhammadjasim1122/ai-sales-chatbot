require('dotenv').config();

module.exports = {
    openaiApiKey: process.env.OPENAI_API_KEY ? process.env.OPENAI_API_KEY.trim() : undefined,
    geminiApiKey: process.env.GEMINI_API_KEY ? process.env.GEMINI_API_KEY.trim() : undefined,
    model: 'gemini-flash-latest',
    temperature: 0.7,
};
