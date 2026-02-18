 import * as menuService from "./menu.service.js";

/* Create menu item (Admin) */
export const createMenu = async (req, res, next) => {
  try {
    const menu = await menuService.createMenuItem({ ...req.body, createdBy: req.user._id });
    res.status(201).json({ success: true, message: "Menu item created successfully", data: menu });
  } catch (err) {
    next(err);
  }
};

/* Get all menus (Public) */
export const getMenus = async (req, res, next) => {
  try {
    const menus = await menuService.getMenuList(req.query);
    res.status(200).json({ success: true, count: menus.length, data: menus });
  } catch (err) {
    next(err);
  }
};

/* Get menu details by slug (Public) */
export const getMenuDetails = async (req, res, next) => {
  try {
    const menu = await menuService.getMenuBySlug(req.params.slug);
    if (!menu) return res.status(404).json({ success: false, message: "Menu item not found" });
    res.status(200).json({ success: true, data: menu });
  } catch (err) {
    next(err);
  }
};

/* Update menu item (Admin) */
export const updateMenu = async (req, res, next) => {
  try {
    const menu = await menuService.updateMenuItem(req.params.id, req.body);
    if (!menu) return res.status(404).json({ success: false, message: "Menu item not found" });
    res.status(200).json({ success: true, data: menu });
  } catch (err) {
    next(err);
  }
};

/* Delete menu item (Admin) */
export const deleteMenu = async (req, res, next) => {
  try {
    const menu = await menuService.deleteMenuItem(req.params.id);
    if (!menu) return res.status(404).json({ success: false, message: "Menu item not found" });
    res.status(200).json({ success: true, message: "Menu item deleted successfully" });
  } catch (err) {
    next(err);
  }
};
