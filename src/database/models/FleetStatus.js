const mongoose = require('mongoose');

// This model tracks availability per day to easily query gaps
const fleetStatusSchema = new mongoose.Schema({
    car: { type: mongoose.Schema.Types.ObjectId, ref: 'Car', required: true },
    date: { type: Date, required: true },
    status: { type: String, enum: ['Available', 'Booked', 'Maintenance'], default: 'Available' },
    bookingRef: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking' }
});

// Compound index to ensure one status per car per day
fleetStatusSchema.index({ car: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('FleetStatus', fleetStatusSchema);
