import express from "express";
import protect from "../middlewares/protect.js";
import { createFood, getFoods } from "../controllers/foodControllers.js";
import upload from "../middlewares/multer.js";

const router = express.Router();

router.use(protect);

router.route("/").get(getFoods);

router.use(protect);

router.route("/partner").post(upload.single("image"), createFood).get(getFoods);

export default router;
