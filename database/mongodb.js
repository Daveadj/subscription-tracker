import mongoose from "mongoose";
import { DB_URI, NODE_ENV } from "../config/env.js";

if (!DB_URI) {
    throw new Error("Please provide a valid database URI");
}

const connectToDatabase = async () => {
    try {
        await mongoose.connect(DB_URI);
        console.log(`Connected to MongoDB in ${NODE_ENV}`);
    } catch (error) {
        console.error(`Failed to connect to MongoDB in ${NODE_ENV}:`, error);
        process.exit(1);
    }
};

export default connectToDatabase;
