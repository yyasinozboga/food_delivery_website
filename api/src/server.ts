import mongoose from "mongoose";
import config from "./config/enviroment.js";
import express from "express";
import cookieParser from "cookie-parser";
import authRouter from "./routes/authRoutes.js";
import foodRouter from "./routes/foodRoutes.js";
import restaurantRouter from "./routes/restaurantRoutes.js";
import cartRouter from "./routes/cartRoutes.js";
import errorHandler from "./middlewares/errorHandler.js";
import cors from "cors";

mongoose
  .connect(config.MONGO_URI)
  .then(() => console.log("🎾 Connected mongodb successfully 🎾"))
  .catch(() => console.log("💥 Failed to connect to Mongodb 💥"));

const app = express();

app.use(
  cors({
    origin: config.CROSS_ORIGIN,
    methods: ["GET", "POST", "PATCH", "PUT", "DELETE"],
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRouter);
app.use("/api/foods", foodRouter);
app.use("/api/restaurants", restaurantRouter);
app.use("/api/carts", cartRouter);

app.use(errorHandler);

app.listen(config.PORT, () => console.log(`⚾️ Listening on ${config.PORT}`));
