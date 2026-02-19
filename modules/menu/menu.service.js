 import Menu from "./menu.model.js";
import cloudinary from "cloudinary";

// Configure Cloudinary
cloudinary.v2.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

/* =========================
   Create menu item (Public)
========================= */
export const createMenuItem = async (data) => {
  // If image file is provided, upload to Cloudinary
  if (data.imageFile) {
    const uploadRes = await cloudinary.v2.uploader.upload(data.imageFile, {
      folder: "menus", // optional folder
    });
    data.image = uploadRes.secure_url;
    delete data.imageFile; // remove temp field
  }

  const menu = await Menu.create(data);
  return await menu.populate("category", "name");
};

/* =========================
   Get menu list with filters & pagination (Public)
========================= */
export const getMenuList = async (queryParams) => {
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
    .skip((page - 1) * limit)
    .limit(Number(limit))
    .sort({ createdAt: -1 });
};

/* =========================
   Get menu by slug (Public)
========================= */
export const getMenuBySlug = async (slug) => {
  return await Menu.findOne({ slug }).populate("category", "name");
};

/* =========================
   Update menu item by ID (Public)
========================= */
export const updateMenuItem = async (id, data) => {
  // If updating image, upload to Cloudinary
  if (data.imageFile) {
    const uploadRes = await cloudinary.v2.uploader.upload(data.imageFile, {
      folder: "menus",
    });
    data.image = uploadRes.secure_url;
    delete data.imageFile;
  }

  const menu = await Menu.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });

  return menu ? await menu.populate("category", "name") : null;
};

/* =========================
   Delete menu item by ID (Public)
========================= */
export const deleteMenuItem = async (id) => {
  return await Menu.findByIdAndDelete(id);
};
