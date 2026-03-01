import bcrypt from "bcryptjs";
import User from "../models/User.Model.js";
import asyncHandler from "../middlewares/asyncHandler.js";
import ErrorResponse from "../utils/errorResponse.js";
import { generateToken } from "../utils/generateToken.js";

// Registration Controllers
export const register = asyncHandler(async (req, res, next) => {
  const { username, email, password } = req.body;

  try {
    if (!username || !email || !password) {
      return next(
        new ErrorResponse("Please provide all required fields.", 400),
      );
    }

    const userExist = await User.findOne({ email });

    if (userExist) {
      return next(
        new ErrorResponse("User with the same email already exists", 401),
      );
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const user = new User({
      username,
      email,
      password: passwordHash,
    });

    await user.save();

    return res.status(201).json({
      success: true,
      message: "Registered Successfully.",
    });
  } catch (error) {
    return next(error);
  }
});

// Login Controller
export const login = asyncHandler(async (req, res, next) => {
  const { email, password } = req.body;
  try {
    if (!email || !password) {
      return next(new ErrorResponse("Please provide email and password", 400));
    }

    const user = await User.findOne({ email });

    if (!user) {
      return next(new ErrorResponse("Invalid credentials", 401));
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return next(new ErrorResponse("Invalid credentials", 401));
    }

    const token = generateToken(user);

    return res.status(200).json({
      success: true,
      token: token,
    });
  } catch (error) {
    return next(error);
  }
});
