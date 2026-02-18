 import express from "express";
import {
  createMenu,
  getMenus,
  getMenuDetails,
  updateMenu,
  deleteMenu,
} from "./menu.controller.js";

import { protect, adminOnly } from "../../middlewares/auth.js";
import { validate } from "../../middlewares/menu/validate.js";
import { createMenuSchema, updateMenuSchema } from "./menu.validation.js";

const router = express.Router();

/* -------------------- Public Routes -------------------- */
router.get("/", getMenus);                     // List menus
router.get("/slug/:slug", getMenuDetails);     // Get menu by slug

/* -------------------- Admin Protected Routes -------------------- */
router.post("/", protect, adminOnly, validate(createMenuSchema), createMenu);
router.put("/:id", protect, adminOnly, validate(updateMenuSchema), updateMenu);
router.delete("/:id", protect, adminOnly, deleteMenu);

export default router;
