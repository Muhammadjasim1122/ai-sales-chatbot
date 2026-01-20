
const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

async function listModels() {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    console.log("Fetching available models...");

    try {
        console.log("Testing 'gemini-1.0-pro'...");
        const model = genAI.getGenerativeModel({ model: "gemini-1.0-pro" });
        const result = await model.generateContent("Hello");
        console.log("Success with gemini-1.0-pro:", result.response.text());

    } catch (error) {
        console.error("Error gemini-1.0-pro:", error.message);
    }

    try {
        console.log("Testing 'gemini-1.5-flash-latest'...");
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });
        const result = await model.generateContent("Hello");
        console.log("Success with gemini-1.5-flash-latest:", result.response.text());

    } catch (error) {
        console.error("Error gemini-1.5-flash-latest:", error.message);
    }
}

listModels();
