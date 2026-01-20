
const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

async function listModels() {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    console.log("Fetching available models...");

    try {
        const model = genAI.getGenerativeModel({ model: "gemini-pro" }); // Dummy init to get client, or use explicit list method if available in SDK
        // The SDK doesn't always expose listModels directly on the main class in older versions, 
        // but newer versions do: genAI.getGenerativeModel is for inference.
        // We might need to make a raw REST call if the SDK doesn't support listing easily, 
        // but let's try to just test "gemini-pro" first as a sanity check.

        // Actually, checking the docs, we can't easily list models via this SDK instance in succinct code 
        // without knowing the exact version capabilities. 
        // Instead, let's just try to generate content with 'gemini-pro' to see if it works.

        console.log("Testing 'gemini-pro'...");
        const proModel = genAI.getGenerativeModel({ model: "gemini-pro" });
        const result = await proModel.generateContent("Hello");
        console.log("Success with gemini-pro:", result.response.text());

        console.log("Testing 'gemini-1.5-flash'...");
        const flashModel = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const result2 = await flashModel.generateContent("Hello");
        console.log("Success with gemini-1.5-flash:", result2.response.text());

    } catch (error) {
        console.error("Error:", error.message);
    }
}

listModels();
