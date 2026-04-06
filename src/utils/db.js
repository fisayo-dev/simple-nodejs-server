import mongoose from "mongoose";
import { MONGODB_URL } from "../config/env.js";

if (!MONGODB_URL) {
  throw new Error(
    "Pls define the MONGODB_URL environment variable inside .env",
  );
}

// Connect to DB
const connectToDatabase = async () => {
  try {
    await mongoose.connect(MONGODB_URL);
    console.log("Connected to database!");
  } catch (error) {
    console.log("Error connecting to database", error);
  }
};

export default connectToDatabase;
