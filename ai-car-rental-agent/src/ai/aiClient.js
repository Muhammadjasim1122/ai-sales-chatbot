const OpenAI = require('openai');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const { openaiApiKey, geminiApiKey, model } = require('../config/aiConfig');

let openaiClient;
let geminiClient;
let geminiModel;

if (openaiApiKey) {
    openaiClient = new OpenAI({ apiKey: openaiApiKey });
}

if (geminiApiKey) {
    geminiClient = new GoogleGenerativeAI(geminiApiKey);
    geminiModel = geminiClient.getGenerativeModel({ model: model });
}

if (!openaiClient && !geminiClient) {
    console.warn('No AI API Key found. AI features will not work.');
}

const adaptMessagesForGemini = (messages) => {
    let systemInstruction = undefined;
    const history = [];

    for (const msg of messages) {
        if (msg.role === 'system') {
            systemInstruction = msg.content;
        } else {
            history.push({
                role: msg.role === 'assistant' ? 'model' : 'user',
                parts: [{ text: msg.content }],
            });
        }
    }
    return { systemInstruction, history };
};

const adaptToolsForGemini = (tools) => {
    // Gemini tool format is slightly different, but for now we might need to rely on text-based tool usage 
    // or properly map the JSON schema. 
    // This simple implementation focuses on chat. 
    // TODO: Full function calling mapping for Gemini.
    // For now, simpler to not pass tools if using Gemini unless we map them perfectly.
    // To keep it simple for this step, we will omit tools for Gemini and rely on text interaction or implement mapping later if needed.
    return undefined;
};

exports.getCompletion = async (messages, tools = []) => {
    if (geminiClient && model.includes('gemini')) {
        const { systemInstruction, history } = adaptMessagesForGemini(messages);

        const chat = geminiModel.startChat({
            history: history.slice(0, -1), // All except last
            systemInstruction: systemInstruction ? { role: 'system', parts: [{ text: systemInstruction }] } : undefined,
        });

        const lastMessage = messages[messages.length - 1].content;
        const result = await chat.sendMessage(lastMessage);
        const response = await result.response;
        return { role: 'assistant', content: response.text() };

    } else if (openaiClient) {
        const params = {
            model: model,
            messages: messages,
            temperature: 0.7,
        };

        if (tools.length > 0) {
            params.tools = tools;
            params.tool_choice = 'auto';
        }

        const response = await openaiClient.chat.completions.create(params);
        return response.choices[0].message;
    } else {
        throw new Error('AI Client not initialized or model not supported');
    }
};
