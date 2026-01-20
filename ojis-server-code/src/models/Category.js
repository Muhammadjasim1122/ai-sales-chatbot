import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    // description: { type: String, required: true },
    image: { type: String},
    // link: { type: String, default: "" },
  },
  { timestamps: true } // Automatically adds createdAt & updatedAt fields
);

export default mongoose.model("Category", categorySchema);
