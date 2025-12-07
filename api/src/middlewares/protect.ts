import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import error from "../utils/error.js";
import config from "../config/enviroment.js";
import User from "../models/userModel.js";

const e = error;

type ExtendedPayload = { id: string; restaurant_id?: string } & JwtPayload;

const protect = (req: Request, res: Response, next: NextFunction): void => {
  // Get token from client
  const token = req.cookies.access_token as string;

  // Check the token
  if (!token) return next(e(404, "Token not found"));

  jwt.verify(token, config.JWT_SECRET, async (err, decoded) => {
    // Check the token validate
    if (err) return next(e(404, "Token is not valid or expired"));

    decoded = decoded as ExtendedPayload;

    // Get user by id of the token
    const user = await User.findById(decoded.id);

    // If user not found throw error
    if (!user) return next(e(404, "User not found"));

    // If user exist. Define token id to req.userId
    req.userId = decoded.id;
    req.restaurant_id = decoded?.restaurant_id;

    // And finally go to route handler
    next();
  });

  //! next(); // This runs immediately, before jwt.verify completes
};

export default protect;
