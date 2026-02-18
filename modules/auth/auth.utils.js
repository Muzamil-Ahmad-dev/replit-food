 import jwt from "jsonwebtoken";

const ACCESS_SECRET = process.env.ACCESS_SECRET || "super_access_secret_123";
const REFRESH_SECRET = process.env.REFRESH_SECRET || "super_refresh_secret_456";

export const generateAccessToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, ACCESS_SECRET, { expiresIn: "15m" });

export const generateRefreshToken = (user) =>
  jwt.sign({ id: user._id }, REFRESH_SECRET, { expiresIn: "7d" });

export const verifyAccessToken = (token) => jwt.verify(token, ACCESS_SECRET);
export const verifyRefreshToken = (token) => jwt.verify(token, REFRESH_SECRET);

export { ACCESS_SECRET, REFRESH_SECRET };
