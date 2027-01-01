import mongoose from "mongoose";
import { useNewMediaHost } from "./mediaHost";

mongoose.set("toJSON", { transform: useNewMediaHost }); // Swaps dead media links for the Firebase host

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

async function connectDB() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(process.env.MONGO_URI, {
      maxPoolSize: 5,
      dbName: "projects",
    });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}

export default connectDB;
