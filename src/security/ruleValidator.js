const Joi = require('joi');

const bookingSchema = Joi.object({
    customerName: Joi.string().min(2).required(),
    customerEmail: Joi.string().email().required(),
    carId: Joi.string().required(),
    startDate: Joi.date().iso().required(),
    endDate: Joi.date().iso().min(Joi.ref('startDate')).required(),
    aiInteractionId: Joi.string().optional()
});

exports.validateBookingRequest = (data) => {
    return bookingSchema.validate(data);
};

exports.validateBusinessRules = (bookingContext) => {
    // Example: Prevent bookings longer than 30 days without special approval
    const days = (new Date(bookingContext.endDate) - new Date(bookingContext.startDate)) / (1000 * 60 * 60 * 24);
    if (days > 30) {
        throw new Error("Bookings longer than 30 days require manual admin approval.");
    }
    return true;
};
