import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

export default async function connectDB() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("Database connected");
}
