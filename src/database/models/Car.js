const mongoose = require('mongoose');

const carSchema = new mongoose.Schema({
    make: { type: String, required: true },
    model: { type: String, required: true },
    year: { type: Number, required: true },
    category: { type: String, enum: ['Economy', 'SUV', 'Luxury', 'Sedan'], required: true },
    basePricePerDay: { type: Number, required: true },
    licensePlate: { type: String, unique: true, required: true },
    features: [String],
    imageUrl: String,
    isActive: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Car', carSchema);
