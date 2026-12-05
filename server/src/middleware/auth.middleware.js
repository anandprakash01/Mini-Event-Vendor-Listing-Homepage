import jwt from "jsonwebtoken";
import mongoose from "mongoose";

import {AppError} from "../utils/AppError.js";
import {env} from "../config/env.js";
import {asyncHandler} from "../utils/asyncHandler.js";
import {User} from "../modules/user/user.model.js";

const protect = asyncHandler(async (req, res, next) => {
  const token = req.cookies?.jwt;
  if (!token) {
    throw new AppError(401, "Please login to get access");
  }

  const decoded = jwt.verify(token, env.JWT_SECRET_KEY);

  if (!mongoose.isValidObjectId(decoded.id)) {
    throw new AppError(401, "Invalid token, Please login");
  }
  const currentUser = await User.findById(decoded.id);

  req.user = currentUser;
  next();
});

export {protect};
