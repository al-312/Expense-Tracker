import * as mongoose from "mongoose";
import {MONGODB_URI} from "../constants/env";

const connectDatabase = async () => {
    try {
    console.log("Connecting to database...");
        const connection = await mongoose.connect(MONGODB_URI, );
        console.log("Database connected successfully", connection.connection.name);
    } catch (e) {
        console.error("Database connection failed", e);
        process.exit(1);
    }
}

export default connectDatabase;