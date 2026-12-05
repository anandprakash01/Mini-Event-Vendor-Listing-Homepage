import http from "http";
import "./utils/crashHandler.js";

import {env} from "./config/env.js";
import {connectDB} from "./config/db.js";
import {app} from "./app.js";
import {seedVendors} from "./seed/seedVendors.js";

const server = http.createServer(app);

server.on("error", err => {
  if (err.code === "EADDRINUSE") {
    console.log(`[FATAL] [SEVER] Port ${env.PORT} is already in use`, err.message);
  } else {
    console.log(`[FATAL] [SEVER] server startup error:`, err.message);
  }
  process.exit(1);
});

const startServer = async () => {
  await connectDB();
  seedVendors();

  server.listen(env.PORT, () => {
    console.log(
      `[INFO ] [SERVER] ${env.NODE_ENV} mode server started on port : ${env.PORT}`,
    );
  });
};

startServer();

process.on("unhandledRejection", err => {
  console.error("[FATAL] [PROCESS] UNHANDLED REJECTION! Shutting down...");
  console.error(err.name, err.message, err.stack);
  if (server.listening) {
    server.close(() => {
      process.exit(1);
    });
  } else {
    process.exit(1);
  }
});
