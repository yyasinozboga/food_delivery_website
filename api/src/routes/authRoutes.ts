import express from "express";
import {
  getProfile,
  login,
  logout,
  partnerLogin,
  register,
  removeUser,
  setLocation,
  updateUser,
} from "../controllers/authControllers.js";
import protect from "../middlewares/protect.js";
import { createPartnerAccount } from "../controllers/authControllers.js";

const router = express.Router();

router.post("/register", register);

router.post("/login", login);

router.get("/profile", protect, getProfile);

router.post("/partner/register", createPartnerAccount);

router.post("/partner/login", partnerLogin);

router.patch("/location", protect, setLocation);

router.route("/account").patch(protect, updateUser).delete(protect, removeUser);

router.post("/logout", protect, logout);

export default router;
