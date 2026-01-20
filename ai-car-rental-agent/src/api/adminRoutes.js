const express = require('express');
const router = express.Router();
const Car = require('../database/models/Car');
const DiscountRule = require('../database/models/DiscountRule');

// --- Car Management ---
router.post('/cars', async (req, res) => {
    try {
        const car = new Car(req.body);
        await car.save();
        res.status(201).json(car);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

router.get('/cars', async (req, res) => {
    const cars = await Car.find();
    res.json(cars);
});

// --- Discount Management ---
router.post('/discounts', async (req, res) => {
    try {
        const rule = new DiscountRule(req.body);
        await rule.save();
        res.status(201).json(rule);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

module.exports = router;
