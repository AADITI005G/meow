import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config(); // Load variables from .env file

// Function to connect to MongoDB Atlas
const connectDB = async () => {
  try {
    // Connect to the database using the connection string from .env
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ MongoDB connected successfully!");
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);
    process.exit(1); // Stop the server if connection fails
  }
};

// Export the function so it can be used in server.js
export default connectDB;
