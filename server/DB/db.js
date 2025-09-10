import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();
const url = process.env.MONGO_URI;

const ConnectDb = async () => {
  try {
    await mongoose.connect(url);
    console.log("database connected successfully");
  } catch (err) {
    console.log("error occured", err);
    process.exit(1);
  }
};

export default ConnectDb;
