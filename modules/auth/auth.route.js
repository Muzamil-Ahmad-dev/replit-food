 import express from "express";
import validateRequest from "../../middlewares/validateRequest.js";
import { register, login, refreshToken, logout } from "./auth.controller.js";
import { protect, adminOnly } from "../../middlewares/auth.js";
import { registerValidation, loginValidation } from "./auth.validation.js";

const router = express.Router();

/* ========== PUBLIC ROUTES ========== */
router.post("/register", registerValidation, validateRequest, register);
router.post("/login", loginValidation, validateRequest, login);
router.post("/refresh", refreshToken);
router.post("/logout", logout);

/* ========== PROTECTED ROUTES ========== */
router.get("/user/profile", protect, (req, res) => {
  res.status(200).json({ success: true, user: req.user });
});

router.get("/admin/dashboard", protect, adminOnly, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to admin dashboard",
    admin: req.user,
  });
});

export default router;
