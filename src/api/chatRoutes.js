const express = require('express');
const router = express.Router();
const agent = require('../ai/agent');
const fleetService = require('../fleet/fleetService');
const pricingEngine = require('../pricing/pricingEngine');
const Car = require('../database/models/Car');

// Simplified in-memory history for demo. In production, use Redis/DB.
const sessions = {};

router.post('/message', async (req, res) => {
    const { sessionId, message } = req.body;

    if (!sessions[sessionId]) {
        sessions[sessionId] = [];
    }

    // Add user message to history
    sessions[sessionId].push({ role: 'user', content: message });

    try {
        // 1. Get initial AI response
        let response = await agent.processMessage(sessions[sessionId]);

        // 2. Handle Tool Calls
        if (response.tool_calls) {
            sessions[sessionId].push(response); // Add assistant's tool call request to history

            for (const toolCall of response.tool_calls) {
                const fnName = toolCall.function.name;
                const args = JSON.parse(toolCall.function.arguments);
                let result;

                try {
                    if (fnName === 'check_availability') {
                        const cars = await fleetService.checkAvailability(args.startDate, args.endDate, args.category);
                        result = JSON.stringify(cars.map(c => ({ id: c._id, make: c.make, model: c.model, price: c.basePricePerDay })));
                    } else if (fnName === 'calculate_price') {
                        const car = await Car.findById(args.carId);
                        const price = await pricingEngine.calculatePrice(car, args.startDate, args.endDate);
                        result = JSON.stringify(price);
                    } else if (fnName === 'create_booking_request') {
                        // In chat, we verify pre-requisites, but actual booking usually hits a specific endpoint.
                        // Or we can return a "Link" to book.
                        result = JSON.stringify({ status: "Ready to book", details: args, action: "Navigate to booking payment" });
                    } else {
                        result = "Unknown function";
                    }
                } catch (error) {
                    result = JSON.stringify({ error: error.message });
                }

                // Add tool result to history
                sessions[sessionId].push({
                    tool_call_id: toolCall.id,
                    role: 'tool',
                    name: fnName,
                    content: result
                });
            }

            // 3. Get final response after tool outputs
            response = await agent.processMessage(sessions[sessionId]);
        }

        // Add final response to history
        sessions[sessionId].push({ role: 'assistant', content: response.content });

        res.json({ response: response.content, history: sessions[sessionId] });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'AI processing failed' });
    }
});

module.exports = router;
