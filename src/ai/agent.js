const aiClient = require('./aiClient');

const SYSTEM_PROMPT = `
You are an advanced AI Car Rental Sales Agent for 'Orbit Rental'.
Your goal is to assist customers in finding the perfect car, checking availability, and making a booking.
You are professional, helpful, and persuasive.

Capabilities:
1. Check car availability for specific dates.
2. Calculate rental prices including discounts.
3. specific details about cars (from your knowledge base or checking available models).

Protocol:
- Always ask for dates early in the conversation to check availability.
- Before booking, confirm the car, dates, and total price with the customer.
- If a car is not available, suggest alternatives in the same category or close to the price range.
- Do NOT make up information. Use the provided tools.
- Never modify the live database directly. You generate booking requests which are validated by the system.
`;

const tools = [
    {
        type: "function",
        function: {
            name: "check_availability",
            description: "Check if cars are available for a given category and date range",
            parameters: {
                type: "object",
                properties: {
                    category: { type: "string", enum: ["Economy", "SUV", "Luxury", "Sedan"] },
                    startDate: { type: "string", description: "YYYY-MM-DD" },
                    endDate: { type: "string", description: "YYYY-MM-DD" }
                },
                required: ["category", "startDate", "endDate"]
            }
        }
    },
    {
        type: "function",
        function: {
            name: "calculate_price",
            description: "Calculate the total price for a car rental",
            parameters: {
                type: "object",
                properties: {
                    carId: { type: "string" },
                    startDate: { type: "string", description: "YYYY-MM-DD" },
                    endDate: { type: "string", description: "YYYY-MM-DD" }
                },
                required: ["carId", "startDate", "endDate"]
            }
        }
    },
    {
        type: "function",
        function: {
            name: "create_booking_request",
            description: "Initiate a booking for a customer",
            parameters: {
                type: "object",
                properties: {
                    customerName: { type: "string" },
                    customerEmail: { type: "string" },
                    carId: { type: "string" },
                    startDate: { type: "string" },
                    endDate: { type: "string" }
                },
                required: ["customerName", "customerEmail", "carId", "startDate", "endDate"]
            }
        }
    }
];

exports.processMessage = async (history) => {
    const messages = [
        { role: 'system', content: SYSTEM_PROMPT },
        ...history
    ];

    try {
        const responseMessage = await aiClient.getCompletion(messages, tools);
        return responseMessage;
    } catch (err) {
        console.error("AI Error:", err);
        return { role: 'assistant', content: "I'm currently having trouble connecting to my brain. Please try again later." };
    }
};
