 import express from "express";
import multer from "multer";
import { validate } from "../../middlewares/menu/validate.js";
import { createMenuSchema, updateMenuSchema } from "./menu.validation.js";
import {
  createMenu,
  getMenus,
  getMenuDetails,
  updateMenu,
  deleteMenu,
} from "./menu.controller.js";

// Multer memory storage (stores file in memory buffer)
const upload = multer({ storage: multer.memoryStorage() });

const router = express.Router();

/**
 * @route   POST /api/menus
 * @desc    Create a new menu item
 * @access  Public or Private (depending on your auth)
 */
router.post("/", upload.single("imageFile"), validate(createMenuSchema), createMenu);

/**
 * @route   GET /api/menu
 * @desc    Get all menus with optional filters, pagination, and sorting
 * @access  Public
 */
router.get("/", getMenus);

/**
 * @route   GET /api/menu/slug/:slug
 * @desc    Get menu details by slug
 * @access  Public
 */
router.get("/slug/:slug", getMenuDetails);

/**
 * @route   PUT /api/menu/:id
 * @desc    Update a menu item
 * @access  Public or Private
 */
router.put("/:id", upload.single("imageFile"), validate(updateMenuSchema), updateMenu);

/**
 * @route   DELETE /api/menu/:id
 * @desc    Delete a menu item
 * @access  Public or Private
 */
router.delete("/:id", deleteMenu);

export default router;
