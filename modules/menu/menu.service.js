 import Menu from "./menu.model.js";
import cloudinary from "../../config/cloudinary.js";

// Upload image buffer to Cloudinary
const uploadImage = (buffer) => {
  return new Promise((resolve, reject) => {
    cloudinary.uploader.upload_stream(
      {
        folder: "menus",
        resource_type: "image",
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result.secure_url);
      }
    ).end(buffer);
  });
};

// CREATE MENU
export const createMenuItem = async (data) => {
  try {
    if (data.imageFile?.buffer) {
      data.image = await uploadImage(data.imageFile.buffer);
      delete data.imageFile;
    }

    const menu = await Menu.create(data);
    return await menu.populate("category", "name");
  } catch (err) {
    throw new Error("Failed to create menu item: " + err.message);
  }
};

// GET MENU LIST
export const getMenuList = async (queryParams) => {
  try {
    const {
      page = 1,
      limit = 10,
      category,
      isVeg,
      spiceLevel,
      minPrice,
      maxPrice,
    } = queryParams;

    const query = {};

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
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit))
      .sort({ createdAt: -1 });
  } catch (err) {
    throw new Error("Failed to fetch menu list: " + err.message);
  }
};

// GET MENU BY SLUG
export const getMenuBySlug = async (slug) => {
  try {
    const menu = await Menu.findOne({ slug }).populate("category", "name");
    if (!menu) throw new Error("Menu item not found");
    return menu;
  } catch (err) {
    throw new Error("Failed to fetch menu details: " + err.message);
  }
};

// UPDATE MENU
export const updateMenuItem = async (id, data) => {
  try {
    if (data.imageFile?.buffer) {
      data.image = await uploadImage(data.imageFile.buffer);
      delete data.imageFile;
    }

    const menu = await Menu.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    });

    if (!menu) throw new Error("Menu item not found");

    return await menu.populate("category", "name");
  } catch (err) {
    throw new Error("Failed to update menu item: " + err.message);
  }
};

// DELETE MENU
export const deleteMenuItem = async (id) => {
  try {
    const menu = await Menu.findByIdAndDelete(id);
    if (!menu) throw new Error("Menu item not found");
    return menu;
  } catch (err) {
    throw new Error("Failed to delete menu item: " + err.message);
  }
};
