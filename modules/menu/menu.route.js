 import express from "express";
import {
  createMenu,
  getMenus,
  getMenuDetails,
  updateMenu,
  deleteMenu,
} from "./menu.controller.js";

import { validate } from "../../middlewares/menu/validate.js";
import { createMenuSchema, updateMenuSchema } from "./menu.validation.js";

const router = express.Router();

/* -------------------- Public CRUD Routes -------------------- */

// CREATE menu
router.post("/", validate(createMenuSchema), createMenu);

// READ menus
router.get("/", getMenus);                     // List menus
router.get("/slug/:slug", getMenuDetails);     // Get menu by slug

// UPDATE menu
router.put("/:id", validate(updateMenuSchema), updateMenu);

// DELETE menu
router.delete("/:id", deleteMenu);

export default router;
