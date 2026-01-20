const DiscountRule = require('../database/models/DiscountRule');

exports.calculatePrice = async (car, startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);

    // Calculate duration in days (inclusive)
    const durationMs = end - start;
    const days = Math.ceil(durationMs / (1000 * 60 * 60 * 24)) + 1;

    let baseTotal = car.basePricePerDay * days;

    // Fetch applicable rules
    const rules = await DiscountRule.find({ isActive: true });

    let appliedDiscount = null;
    let finalPrice = baseTotal;

    // Simple logic: apply the highest valid discount
    let maxDiscountAmount = 0;

    for (const rule of rules) {
        let isApplicable = false;

        if (rule.conditionType === 'Duration' && days >= rule.minDays) {
            isApplicable = true;
        }
        // Add more logic here for Season/AdvanceBooking

        if (isApplicable) {
            const discountAmount = baseTotal * (rule.discountPercentage / 100);
            if (discountAmount > maxDiscountAmount) {
                maxDiscountAmount = discountAmount;
                appliedDiscount = rule;
            }
        }
    }

    finalPrice = baseTotal - maxDiscountAmount;

    return {
        basePrice: baseTotal,
        finalPrice,
        days,
        appliedDiscount: appliedDiscount ? appliedDiscount.name : null
    };
};
