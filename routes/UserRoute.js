import express from "express";
import { getProfile } from "../controllers/UserController.js";
import verifyToken from "../middlewares/verifyToken.js";

const router = express.Router();

router.get("/profile", verifyToken, getProfile);

export default router;
