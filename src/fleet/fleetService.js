const FleetStatus = require('../database/models/FleetStatus');
const Car = require('../database/models/Car');

exports.checkAvailability = async (startDate, endDate, category) => {
    // Convert strings to dates
    const start = new Date(startDate);
    const end = new Date(endDate);

    // 1. Find all active cars in the category
    const cars = await Car.find({ category: category, isActive: true });

    if (cars.length === 0) return [];

    const availableCars = [];

    // For each car, check if it has any 'Booked' or 'Maintenance' status in the range
    for (const car of cars) {
        const conflict = await FleetStatus.findOne({
            car: car._id,
            date: { $gte: start, $lte: end },
            status: { $ne: 'Available' }
        });

        if (!conflict) {
            availableCars.push(car);
        }
    }

    return availableCars;
};

exports.reserveDates = async (carId, startDate, endDate, bookingId) => {
    const start = new Date(startDate);
    const end = new Date(endDate);

    // Creates FleetStatus entries for the range
    const days = [];
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
        days.push(new Date(d));
    }

    const operations = days.map(date => ({
        updateOne: {
            filter: { car: carId, date: date },
            update: { $set: { status: 'Booked', bookingRef: bookingId } },
            upsert: true
        }
    }));

    await FleetStatus.bulkWrite(operations);
};
