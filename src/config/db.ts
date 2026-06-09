import mongoose from "mongoose"
import "dotenv/config"

const MONGO_URI = process.env.MONGO_URI

if(!MONGO_URI) {
  throw new Error("MONGO_URI is undefined")
}

export const connectDB = async() => {
  await mongoose.connect(MONGO_URI)
  console.log("DB connected")
}
