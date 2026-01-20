import mongoose from "mongoose";


const photoSchema = new mongoose.Schema({
    url: { type: String, required: true },
    caption: { type: String, default: '' }
}, { _id: false });

const BookingSchema = new mongoose.Schema(
  {
    pickupDate: {
      type: String,
    //   required: true,
    },
     photos: [photoSchema],
    dropoffDate: {
      type: String,
    //   required: true,
    },
    startTime: {
      type: String,
    //   required: true,
    },
    endTime: {
      type: String,
    //   required: true,
    },
    pickupCity: {
      type: String,
    //   required: true,
    },
    dropoffCity: {
      type: String,
    //   required: true,
    },
    pickupAddress: {
      type: String,
    //   required: true,
    },
    dropoffAddress: {
      type: String,
    //   required: true,
    },
    rentalDays: {
      type: Number,
    //   required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      // required: true,
    },
    totalRent: {
      type: mongoose.Decimal128,
    //   required: true,
    },
    vatAmount: {
      type: mongoose.Decimal128,
    //   required: true,
    },
    deliveryFee: {
      type: mongoose.Decimal128,
    //   required: true,
    },
    depositeAmount: {
      type: mongoose.Decimal128,
    //   required: true,
    },
    finalAmount: {
      type: mongoose.Decimal128,
    //   required: true,
    },
    discount: {
      type: mongoose.Decimal128,
    //   required: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

const Booking = mongoose.model("Booking", BookingSchema);
export default Booking;
