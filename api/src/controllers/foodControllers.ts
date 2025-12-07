import { Food } from "../models/foodModel.js";
import catchAsync from "../utils/catchAsync.js";
import { uploadImage } from "../utils/cloudinary.js";
import error from "../utils/error.js";

const c = catchAsync;
const e = error;

export const getFoods = c(async (req, res, next) => {
  const foods = await Food.find({ restaurant_id: req.restaurant_id });

  if (!foods) return next(e(404, "Foods not found"));

  return res.status(200).json(foods);
});

export const createFood = c(async (req, res, next) => {
  const { url } = await uploadImage(req.file!.buffer);

  const body = { ...req.body, image: url, restaurant_id: req.restaurant_id };

  const newFood = await Food.create(body);

  if (!newFood) return next(e(404, "Failed to create food"));

  return res.status(201).json(newFood);
});
