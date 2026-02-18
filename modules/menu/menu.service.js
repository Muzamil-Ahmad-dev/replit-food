 import Menu from "./menu.model.js";

/* Create menu item */
export const createMenuItem = async (data) => {
  const menu = await Menu.create(data);
  return await menu.populate("category", "name");
};

/* Get menu list with filters and pagination */
export const getMenuList = async (queryParams) => {
  const { page = 1, limit = 10, category, isVeg, spiceLevel, minPrice, maxPrice } = queryParams;
  const query = { isAvailable: true };

  if (category) query.category = category;
  if (isVeg !== undefined) query.isVeg = isVeg === "true";
  if (spiceLevel) query.spiceLevel = spiceLevel;
  if (minPrice || maxPrice) {
    query.price = {};
    if (minPrice) query.price.$gte = Number(minPrice);
    if (maxPrice) query.price.$lte = Number(maxPrice);
  }

  return await Menu.find(query)
    .populate("category", "name")
    .skip((page - 1) * limit)
    .limit(Number(limit))
    .sort({ createdAt: -1 });
};

/* Get menu by slug */
export const getMenuBySlug = async (slug) => {
  return await Menu.findOne({ slug, isAvailable: true }).populate("category", "name");
};

/* Update menu item by ID */
export const updateMenuItem = async (id, data) => {
  const menu = await Menu.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  return menu ? await menu.populate("category", "name") : null;
};

/* Delete menu item by ID */
export const deleteMenuItem = async (id) => {
  return await Menu.findByIdAndDelete(id);
};
