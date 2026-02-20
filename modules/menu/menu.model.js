 import mongoose from "mongoose";

const menuSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    slug: { type: String, unique: true, lowercase: true, trim: true, index: true },
    description: { type: String, maxlength: 500 },
    category: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true, index: true },
    price: { type: Number, required: true, min: 0 },
    discountPrice: { type: Number, default: 0, min: 0 },
    image: { type: String },
    isAvailable: { type: Boolean, default: true, index: true },
    isVeg: { type: Boolean, default: false },
    spiceLevel: { type: String, enum: ["mild", "medium", "hot"], default: "mild" },
    stock: { type: Number, default: 100, min: 0 },
    rating: { type: Number, default: 0, min: 0, max: 5 },
  },
  { timestamps: true }
);

// Generate slug on create
menuSchema.pre("save", function (next) {
  if (!this.slug && this.name) {
    this.slug = this.name.toLowerCase().trim().replace(/\s+/g, "-").replace(/[^\w-]+/g, "");
  }
  next();
});

// Update slug on name change
menuSchema.pre("findOneAndUpdate", function (next) {
  const update = this.getUpdate();
  if (update.name) {
    update.slug = update.name.toLowerCase().trim().replace(/\s+/g, "-").replace(/[^\w-]+/g, "");
    this.setUpdate(update);
  }
  next();
});

export default mongoose.model("Menu", menuSchema);
