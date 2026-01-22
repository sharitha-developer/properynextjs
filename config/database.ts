import mongoose from "mongoose";
let connected = false;

export default async function connectDB(): Promise<void> {
  if (connected) {
    console.log("MONGODB is already connected");
    return;
  }
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("Mongodb uri is not defined in the env");
  }

  // connect to mongodb
  try {
    await mongoose.connect(uri);
    connected = true;
  } catch (error) {
    console.error("MongoDB connection error:", error);
    throw error;
  }
}
