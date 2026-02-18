 import jwt from "jsonwebtoken";
import User from "../../models/user.model.js";
import { generateAccessToken, generateRefreshToken } from "./auth.utils.js";
import ApiError from "../../utils/ApiError.js";
import asyncHandler from "../../middlewares/asyncHandler.js";

/* ------------------
   Register
------------------ */
export const register = asyncHandler(async (req, res) => {
  const { name, email, password, role } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) throw new ApiError(400, "Email already in use");

  const user = await User.create({ name, email, password, role });

  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);

  // Return tokens in headers
  res.setHeader("x-access-token", accessToken);
  res.setHeader("x-refresh-token", refreshToken);

  res.status(201).json({
    success: true,
    message: "User registered successfully",
    user: { id: user._id, name: user.name, email: user.email, role: user.role },
  });
});

/* ------------------
   Login
------------------ */
export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user || !(await user.comparePassword(password))) {
    throw new ApiError(401, "Invalid credentials");
  }

  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);

  res.setHeader("x-access-token", accessToken);
  res.setHeader("x-refresh-token", refreshToken);

  res.status(200).json({
    success: true,
    message: "Login successful",
    user: { id: user._id, name: user.name, email: user.email, role: user.role },
  });
});

/* ------------------
   Logout
   - Client can delete tokens on their side
------------------ */
export const logout = asyncHandler(async (req, res) => {
  res.setHeader("x-access-token", "");
  res.setHeader("x-refresh-token", "");
  res.json({ success: true, message: "Logged out successfully" });
});

/* ------------------
   Refresh Access Token
------------------ */
export const refreshToken = asyncHandler(async (req, res) => {
  const token = req.headers["x-refresh-token"];
  if (!token) throw new ApiError(401, "Refresh token missing");

  try {
    const decoded = jwt.verify(token, process.env.REFRESH_SECRET || "super_refresh_secret_456");

    const user = await User.findById(decoded.id).select("-password");
    if (!user) throw new ApiError(401, "User not found");

    const accessToken = generateAccessToken(user);
    res.setHeader("x-access-token", accessToken);

    res.status(200).json({
      success: true,
      message: "Access token refreshed",
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    throw new ApiError(401, "Invalid refresh token");
  }
});
