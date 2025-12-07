import Restaurant from "../models/restaurantModel.js";
import catchAsync from "../utils/catchAsync.js";
import { uploadImage } from "../utils/cloudinary.js";
import error from "../utils/error.js";

const c = catchAsync;
const e = error;

export const getRestaurants = c(async (req, res, next) => {
  const restaurants = await Restaurant.find().select("restaurant_name image");

  if (!restaurants) return next(e(500, "Internal server error"));

  res.status(200).json(restaurants);
});

export const getRestaurantById = c(async (req, res, next) => {
  const restaurant = await Restaurant.findById(
    req.restaurant_id || req.params.id
  ).populate("foods");

  if (!restaurant) return next(e(404, "Restaurant not found"));

  res.status(200).json(restaurant);
});

export const createRestaurant = c(async (req, res, next) => {
  const newRestaurant = await Restaurant.create(req.body);

  if (!newRestaurant) return next(e(404, "Could not create restaurant"));

  res.status(201).json(newRestaurant);
});

export const updateRestaurant = c(async (req, res, next) => {
  const { about } = req.body;

  let updatedRestaurant;

  if (about) {
    const restaurant = await Restaurant.findById(req.restaurant_id);

    if (!restaurant) return next(e(404, "Restaurant not found"));

    restaurant.about = { ...restaurant.toObject().about, ...req.body.about };

    updatedRestaurant = await restaurant.save();
  } else {
    const restaurant = await Restaurant.findByIdAndUpdate(
      req.restaurant_id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!restaurant) return next(e(404, "Restaurant not found"));

    updatedRestaurant = restaurant;
  }

  res.status(200).json(updatedRestaurant);
});

export const updateImage = c(async (req, res, next) => {
  const { url } = await uploadImage(req.file!.buffer);

  const updatedRestaurant = await Restaurant.findByIdAndUpdate(
    req.restaurant_id,
    { image: url },
    { new: true }
  );

  if (!updatedRestaurant) return next(e(404, "Restaurant not found"));

  return res.status(200).json(updatedRestaurant);
});
