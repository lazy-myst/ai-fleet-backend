import express from "express";
import authRoutes from "./AuthRoute.js";
import userRoutes from "./UserRoute.js";
const router = express.Router();

router.use("/auth", authRoutes);

router.use("/user", userRoutes);

export default router;
