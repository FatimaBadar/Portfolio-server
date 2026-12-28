import mongoose from "mongoose";

const contactMessageSchema = new mongoose.Schema(
  {
    firstname: { type: String, required: true, trim: true, maxlength: 100 },
    lastname: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, trim: true, maxlength: 254 },
    message: { type: String, required: true, maxlength: 5000 },
    emailSent: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model("ContactMessage", contactMessageSchema);
