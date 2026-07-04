const mongoose = require("mongoose");

const CATEGORIES = ["jewelry", "bouquets", "photo-hampers", "valentine-boxes"];

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    category: { type: String, required: true, enum: CATEGORIES },
    shortDescription: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    images: { type: [String], required: true },
    customization: {
      allowName: { type: Boolean, default: false },
      allowMessage: { type: Boolean, default: false },
      colorOptions: { type: [String], default: [] },
    },
    featured: { type: Boolean, default: false },
    inStock: { type: Boolean, default: true },
  },
  { timestamps: true }
);

productSchema.statics.CATEGORIES = CATEGORIES;

module.exports = mongoose.model("Product", productSchema);
