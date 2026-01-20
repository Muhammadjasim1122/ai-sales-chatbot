import mongoose from "mongoose";

const gallaboxSchema = new mongoose.Schema(
  {
    identifier: { type: String, required: true },
    gclid: { type: String, default:"" },
    fbclid: { type: String, default:"" },
    utmsource: { type: String, default: "" },
    utmmedium: { type: String, default: "" },
    utm_campaigns: { type: String, default: "" },
    utmterm: { type: String, default: "" },
    utmcontent: { type: String, default: "" },
    bookingvalue: { type: String, default: "" },
  },
);

export default mongoose.model("GallaboxIdentifier", gallaboxSchema);
