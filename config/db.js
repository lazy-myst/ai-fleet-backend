import mongoose from "mongoose";
import { getEnv } from "../utils/env.js";

const url = getEnv("MONGO_URI");
const connectionUrl = url;

let connection; // Declare a global variable to hold the connection

const connectDB = async () => {
  try {
    mongoose.set("strictQuery", false);
    mongoose.set("strictPopulate", false);
    connection = await mongoose.connect(connectionUrl);
    console.log("🚀 ~ MongoDB connection SUCCESS");
  } catch (error) {
    console.error("🚀 ~ MongoDB connection FAIL");
    console.error(error);
    process.exit(1);
  }
};

export { connectDB, connection };
