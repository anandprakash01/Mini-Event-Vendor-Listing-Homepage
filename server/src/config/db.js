import mongoose from "mongoose";

import {env} from "./env.js";

mongoose.connection.on("error", error => {
  console.log(`[WARN ] [DB] mongoDB cluster encountered and error`, error.message);
});
mongoose.connection.on("disconnected", () => {
  console.log(
    `[WARN ] [DB] mongoDB cluster disconnected at ${new Date().toLocaleString()}, attempting to reconnect...`,
  );
});
mongoose.connection.on("reconnected", () => {
  console.log(`[INFO ] [DB] mongoDB cluster restored at ${new Date().toLocaleString()}`);
});

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(env.MONGO_URI);
    console.log(`[INFO ] [DB] mongoDB cluster connected: ${conn.connection.host}`);
  } catch (err) {
    console.log(`[FATAL] [DB] mongoDB cluster initial connection failed: `, err.message);
    process.exit(1);
  }
};

export {connectDB};
