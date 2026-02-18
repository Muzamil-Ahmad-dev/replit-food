 import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import { ACCESS_SECRET, REFRESH_SECRET } from "../modules/auth/auth.utils.js";

/* ------------------
   Protect Middleware
   - Reads JWT from Authorization header
   - Attaches user to req.user
------------------ */
export const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.startsWith("Bearer")
      ? authHeader.split(" ")[1]
      : null;

    if (!token) return res.status(401).json({ message: "Not authorized, token missing" });

    const decoded = jwt.verify(token, ACCESS_SECRET);
    const user = await User.findById(decoded.id).select("-password");
    if (!user) return res.status(401).json({ message: "User not found" });

    req.user = user;
    next();
  } catch (error) {
    console.error("Protect middleware error:", error.message);
    return res.status(401).json({ message: "Not authorized, token invalid" });
  }
};

/* ------------------
   Admin Only Middleware
------------------ */
export const adminOnly = (req, res, next) => {
  if (!req.user) return res.status(401).json({ message: "Not authorized" });
  if (req.user.role !== "admin")
    return res.status(403).json({ message: "Access denied, admin only" });
  next();
};

/* ------------------
   Refresh Token Middleware
   - Reads refresh token from header
   - Returns new access token
------------------ */
export const refreshTokenMiddleware = async (req, res, next) => {
  try {
    const token = req.headers["x-refresh-token"];
    if (!token) return res.status(401).json({ message: "Refresh token missing" });

    const decoded = jwt.verify(token, REFRESH_SECRET);
    const user = await User.findById(decoded.id).select("-password");
    if (!user) return res.status(401).json({ message: "User not found" });

    const accessToken = jwt.sign({ id: user._id, role: user.role }, ACCESS_SECRET, {
      expiresIn: "15m",
    });

    // Send new access token in header
    res.setHeader("x-access-token", accessToken);
    req.user = user;
    next();
  } catch (error) {
    console.error("Refresh token error:", error.message);
    return res.status(401).json({ message: "Invalid refresh token" });
  }
};
