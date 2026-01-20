import mongoose from "mongoose";

const vehicleSchema = new mongoose.Schema(
  {
    vehicleName: { type: String, required: true },
    vinSn: { type: String },
    fuelType: { type: String, required: false },
    category: { type: [String], required: false },
    make: { type: String, required: false },
    model: { type: String, required: false },
    year: { type: String, required: false },
    color: { type: String, required: false },
    chassisNumber: { type: String },
    latitude: { type: String },
    longitude: { type: String },
    date: { type: String },
    insuranceExpiry: { type: String },
    plate: { type: String },
    mileage: { type: Number, required: false },
    dailyKmLimit: { type: Number, required: false },
    luggage: { type: Number, required: false },
    door: { type: Number, required: false },
    seat: { type: Number, required: false },
    cylinder: { type: Number, required: false },
    engine: { type: String, required: false },
    dailyRent: { type: Number, required: true },
    finalDailyRent: { type: Number, required: true },
    deposit: { type: Number, required: false },
    dailyKmLimit: { type: Number, required: false },
    weeklyKmLimit: { type: Number, required: false },
    monthlyKmLimit: { type: Number, required: false },
    // weeklyRent: { type: Number, required: true },
    // monthlyRent: { type: Number, required: true },
    hourlyRent: { type: Number, required: false },
    features: { type: [String], default: [] }, // Array of features
    photo: { type: [Object], default: [] }, // Array of objects for images
    isPopular: { type: Boolean, default: false }, // Checkbox: Popular vehicle
  isDiscount: { type: Boolean, default: false }, // Checkbox: Apply discount
  isPublished: { type: Boolean, default: false },
  discountValue: { type: Number,required:false }, // Dropdown: Hourly, Weekly, Monthly
  logo: {type: [Object], default:[]},
  description: { type: String, required: false },
  termsAndConditions: { type: String, required: false }
  },
  { timestamps: true } // Adds createdAt & updatedAt
);

export default mongoose.model("Vehicle", vehicleSchema);
