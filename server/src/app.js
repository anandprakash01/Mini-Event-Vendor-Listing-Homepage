import express from "express";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import cors from "cors";
import cookieParser from "cookie-parser";

import {globalErrorHandler} from "./middleware/error.middleware.js";
import {AppError} from "./utils/AppError.js";
import vendorRoutes from "./modules/vendor/vendor.routes.js";

const app = express();

const corsOption = {
  origin: true,
  credentials: true,
};
app.use(cors(corsOption));
app.use(helmet());

// const limit = rateLimit({
//   limit: 100,
//   windowMs: 1000 * 60 * 15,
//   message: "Too many requests, Try again later",
//   legacyHeaders: false,
//   standardHeaders: true,
// });

app.use(express.json());
app.use(cookieParser());

//check
app.get("/api", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Received",
  });
});

// app.use("/api/v1/auth", authRouter);
// app.use("/api/v1/users", userRouter);

app.use("/api/vendors", vendorRoutes);
app.use((req, res, next) => {
  throw new AppError(`Cannot find ${req.originalUrl} on this server`, 404);
});

app.use(globalErrorHandler);

export {app};
