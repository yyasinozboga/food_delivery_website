import express from "express";
import protect from "../middlewares/protect.js";
import {
  addProductToCart,
  getCartByUserId,
  getCartByUserIdAndRestaurantId,
  removeProductFromCart,
} from "../controllers/cartControllers.js";

const router = express.Router();

router.use(protect);

router.route("/").post(addProductToCart);

router.get("/", getCartByUserId);

router
  .route("/:restaurant_id")
  .get(getCartByUserIdAndRestaurantId)
  .patch(removeProductFromCart);

export default router;
