import {env} from "../config/env.js";

const globalErrorHandler = async (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal Server Error";
  let isOperational = err.isOperational;

  if (err.code === 11000) {
    const field = Object.keys(err.KeyValue)[0];
    statusCode = 400;
    message = `${field} is already in use, please use another one`;
    isOperational = true;
  }
  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map(val => val.message);
    message = `Invalid input data: ${messages.join(", ")}`;
    statusCode = 400;
  }
  if (err.name === "CastError") {
    statusCode = 400;
    message = `Invalid data format provided for the field: ${err.path}`;
    isOperational = true;
  }

  if (err.name === "JsonWebTokenError") {
    statusCode = 401;
    message = "Invalid token, Please login";
    isOperational = true;
  }

  if (err.name === "TokenExpiredError") {
    statusCode = 401;
    message = "You have been logged out, Please login again";
    isOperational = true;
  }

  if (err.name === "NotBefore") {
    statusCode = 401;
    message = "Token is not active yet, Please wait";
    isOperational = true;
  }

  if (env.NODE_ENV !== "production") {
    const logTag = statusCode < 500 ? "[WARN ]" : `[ERROR]`;
    console.log(`${logTag} [EXPRESS] ${message} `);

    return res.status(statusCode).json({
      success: false,
      message,
      stack: err.stack,
    });
  }

  if (isOperational) {
    return res.status(statusCode).json({
      success: false,
      message,
    });
  }
  console.log(`[ERROR] [PROGRAMMING BUG] :`, err);

  res.status(statusCode).json({
    success: false,
    message: "Something went wrong, Please try again later",
  });
};

export {globalErrorHandler};
