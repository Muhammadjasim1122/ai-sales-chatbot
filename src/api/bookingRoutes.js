const express = require('express');
const router = express.Router();
const bookingService = require('../booking/bookingService');
const { validateBookingRequest, validateBusinessRules } = require('../security/ruleValidator');

router.post('/', async (req, res) => {
    try {
        // 1. Validate Input Structure
        const { error, value } = validateBookingRequest(req.body);
        if (error) return res.status(400).json({ error: error.details[0].message });

        // 2. Validate Business Rules
        validateBusinessRules(value);

        // 3. Create Booking
        const booking = await bookingService.createBooking(value);

        res.status(201).json(booking);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

module.exports = router;
