 import * as menuService from "./menu.service.js";
import Category from "../categories/category.model.js";

// Error helper
const handleError = (res, err, status = 500, defaultMsg = "Something went wrong") => {
  console.error(err);
  const message = err.message?.includes("Cloudinary") ? "Image upload failed: " + err.message : err.message || defaultMsg;
  return res.status(status).json({ success: false, message });
};

// CREATE Menu
export const createMenu = async (req, res) => {
  try {
    const { category } = req.body;
    const categoryExists = await Category.findById(category);
    if (!categoryExists) return res.status(400).json({ success: false, message: "Invalid category ID" });

    const menu = await menuService.createMenuItem({ ...req.body, imageFile: req.file });
    return res.status(201).json({ success: true, message: "Menu item created successfully", data: menu });
  } catch (err) {
    return handleError(res, err, 400);
  }
};

// GET All Menus
export const getMenus = async (req, res) => {
  try {
    const menus = await menuService.getMenuList(req.query);
    return res.status(200).json({ success: true, count: menus.length, data: menus });
  } catch (err) {
    return handleError(res, err, 500);
  }
};

// GET Menu by Slug
export const getMenuDetails = async (req, res) => {
  try {
    const menu = await menuService.getMenuBySlug(req.params.slug);
    return res.status(200).json({ success: true, data: menu });
  } catch (err) {
    return handleError(res, err, 404);
  }
};

// UPDATE Menu
export const updateMenu = async (req, res) => {
  try {
    const { category } = req.body;
    if (category) {
      const categoryExists = await Category.findById(category);
      if (!categoryExists) return res.status(400).json({ success: false, message: "Invalid category ID" });
    }

    const menu = await menuService.updateMenuItem(req.params.id, { ...req.body, imageFile: req.file });
    if (!menu) return res.status(404).json({ success: false, message: "Menu item not found" });

    return res.status(200).json({ success: true, data: menu });
  } catch (err) {
    return handleError(res, err, 400);
  }
};

// DELETE Menu
export const deleteMenu = async (req, res) => {
  try {
    await menuService.deleteMenuItem(req.params.id);
    return res.status(200).json({ success: true, message: "Menu item deleted successfully" });
  } catch (err) {
    return handleError(res, err, 404);
  }
};
