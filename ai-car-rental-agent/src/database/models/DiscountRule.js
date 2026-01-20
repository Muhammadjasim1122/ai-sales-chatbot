const mongoose = require('mongoose');

const discountRuleSchema = new mongoose.Schema({
    name: { type: String, required: true },
    conditionType: { type: String, enum: ['Duration', 'Season', 'AdvanceBooking'], required: true },
    minDays: { type: Number }, // For Duration
    minAdvanceDays: { type: Number }, // For AdvanceBooking
    discountPercentage: { type: Number, required: true },
    isActive: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('DiscountRule', discountRuleSchema);
