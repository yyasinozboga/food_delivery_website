import type { Response } from "express";
import config from "../config/enviroment.js";
import User, { type IUser } from "../models/userModel.js";
import catchAsync from "../utils/catchAsync.js";
import error from "../utils/error.js";
import jwt from "jsonwebtoken";
import Restaurant from "../models/restaurantModel.js";

const c = catchAsync;
const e = error;

const signToken = (userId: string, restaurant_id?: string) => {
  return jwt.sign({ id: userId, restaurant_id }, config.JWT_SECRET, {
    expiresIn: config.JWT_EXPIRES,
  });
};

const createSendToken = (
  user: IUser,
  code: number,
  res: Response,
  restaurant_id?: string
) => {
  const token = signToken(user.id as string, restaurant_id);

  res.cookie("access_token", token, {
    expires: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
  });

  res.status(code).json({
    message: "You are logged",
    access_token: token,
    user,
  });
};

export const register = c(async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) return next(e(404, "Email and password required"));

  const newUser = await User.create({
    email: req.body.email,
    password: req.body.password,
    passwordConfirm: req.body.passwordConfirm,
    username: req.body.username,
    name: req.body.name,
    surname: req.body.surname,
  });

  createSendToken(newUser, 201, res);
});

export const login = c(async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password)
    return next(e(404, "Email and password are required"));

  const user = await User.findOne({ email });

  if (!user) return next(e(404, "User not found"));

  if (!(await user.comparePassword(password, user.password)))
    return next(e(404, "Email or password is wrong"));

  createSendToken(user, 200, res);
});

export const partnerLogin = c(async (req, res, next) => {
  const { business_email, password } = req.body;

  if (!business_email || !password)
    return next(e(404, "Business email and password are required"));

  const user = await User.findOne({ email: business_email });

  if (!user || user.role !== "partner")
    return next(e(404, "Partner does not exist"));

  if (password !== user.password)
    return next(e(404, "Email or password is wrong"));

  createSendToken(user, 200, res, user.restaurant_id);
});

export const getProfile = c(async (req, res, next) => {
  const user = await User.findById(req.userId);

  if (!user) return next(e(404, "User not found"));

  return res.status(200).json(user);
});

export const setLocation = c(async (req, res, next) => {
  const user = await User.findById(req.userId);

  if (!user) return next(e(404, "User not found"));

  const updatedUser = await User.findByIdAndUpdate(req.userId, {
    ...user.toObject(),
    location: req.body,
  });

  return res.status(200).json(updatedUser);
});

export const updateUser = c(async (req, res, next) => {
  const user = await User.findById(req.userId);

  if (!user) return next(e(404, "User not found"));

  const updatedUser = await User.findByIdAndUpdate(
    req.userId,
    {
      ...user.toObject(),
      ...req.body,
    },
    { new: true }
  );

  return res.status(200).json(updatedUser);
});

export const removeUser = c(async (req, res, next) => {
  const user = await User.findById(req.userId);

  if (!user) return next(e(404, "User not found"));

  await User.findByIdAndDelete(req.userId);

  return res.status(200).json({ message: "User successfully removed!" });
});

export const createPartnerAccount = c(async (req, res, next) => {
  const newRestaurant = await Restaurant.create({
    restaurant_name: req.body.restaurant_name,
  });

  if (!newRestaurant) next(e(404, "Failed to create restaurant"));

  const newPartner = await User.create({
    name: req.body.partner_name,
    surname: req.body.partner_surname,
    email: req.body.business_email,
    role: "partner",
    restaurant_id: newRestaurant._id.toString(),
  });

  if (!newPartner) next(e(404, "Failed to create partner account"));

  createSendToken(newPartner, 200, res, newPartner.restaurant_id);
});

export const logout = c(async (req, res, next) => {
  return res.clearCookie("access_token").status(200).json({
    message: "Hesaptan çıkış yapıldı",
  });
});
