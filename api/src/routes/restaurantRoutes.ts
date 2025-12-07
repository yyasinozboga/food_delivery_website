import express from "express";
import protect from "../middlewares/protect.js";
import {
  createRestaurant,
  getRestaurantById,
  getRestaurants,
  updateImage,
  updateRestaurant,
} from "../controllers/restaurantControllers.js";
import upload from "../middlewares/multer.js";

const router = express.Router();

router.route("/").get(getRestaurants);

router
  .route("/partner")
  .get(protect, getRestaurantById)
  .patch(protect, updateRestaurant);

router.patch("/partner/image", protect, upload.single("image"), updateImage);

router.route("/:id").get(getRestaurantById);

export default router;
