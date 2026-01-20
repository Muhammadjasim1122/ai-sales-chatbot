const Booking = require('../database/models/Booking');
const fleetService = require('../fleet/fleetService');
const pricingEngine = require('../pricing/pricingEngine');
const Car = require('../database/models/Car');

exports.createBooking = async (bookingData) => {
    const { customerName, customerEmail, carId, startDate, endDate, aiInteractionId } = bookingData;

    const car = await Car.findById(carId);
    if (!car) throw new Error('Car not found');

    // Double check availability
    const availableCars = await fleetService.checkAvailability(startDate, endDate, car.category);
    const isAvailable = availableCars.find(c => c._id.toString() === carId);

    if (!isAvailable) {
        throw new Error('Car is no longer available for these dates.');
    }

    // Calculate Price
    const priceDetails = await pricingEngine.calculatePrice(car, startDate, endDate);

    // Create Booking
    const booking = new Booking({
        customerName,
        customerEmail,
        car: carId,
        startDate,
        endDate,
        totalPrice: priceDetails.finalPrice,
        appliedDiscount: priceDetails.appliedDiscount,
        aiInteractionId,
        status: 'Confirmed'
    });

    await booking.save();

    // Reserve dates
    await fleetService.reserveDates(carId, startDate, endDate, booking._id);

    return booking;
};
