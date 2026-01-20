import mongoose from "mongoose";

const socialSchema = new mongoose.Schema(
  {
    email: { type: String,  },
    phone: { type: String,  },
    whatsapp: { type: String },
    facebook: { type: String },
    instagram: { type: String },
    tiktok: { type: String },
    youtube: { type: String },
	linkedin: { type: String },
	twitter: { type: String },
    headquarters: { type: String, },
  },
  { timestamps: true } 
);

export default mongoose.model("Social", socialSchema);
