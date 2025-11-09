import mongoose from "mongoose";

const VariantSchema = new mongoose.Schema(
  {
    storage: { type: String, required: true, trim: true },
    color: { type: String, required: true, trim: true },
    mrp: { type: Number, required: true, min: 0 },
    price: { type: Number, required: true, min: 0 },
  },
  { _id: false }
);

const ProductSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      index: true,
    },
    image: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    brand: { type: String, default: "" },
    variants: {
      type: [VariantSchema],
      validate: (v) => Array.isArray(v) && v.length > 0,
    },
  },
  { timestamps: true }
);

ProductSchema.index({ "variants.storage": 1, "variants.color": 1 });

export default mongoose.model("Product", ProductSchema);
