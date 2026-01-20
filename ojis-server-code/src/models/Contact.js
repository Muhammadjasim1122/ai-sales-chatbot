import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    whatsapp: { type: String },
    facebook: { type: String },
    instagram: { type: String },
    twitter: { type: String },
	linkedin: { type: String },
    headquarters: { type: String, required: true },
  },
  { timestamps: true } // Automatically adds createdAt & updatedAt
);

export default mongoose.model("Contact", contactSchema);
