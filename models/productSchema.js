import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    brand: {
      type: String,
      required: true,
      trim: true,
    },
    price: {
      type: Number,
      required: true,
    },
    discountPrice: {
      type: Number,
      required: true,
    },
    weight: {
      type: String, // e.g., "500g", "1kg"
      required: true,
    },
    description: {
      type: String,
    },
    category: {
      type: String, // e.g., "Vegetables", "Beverages"
      required: true,
    },
    stockQuantity: {
      type: Number,
      required: true,
      min: 0,
    },
    expiryDate: {
      type: Date, // For perishable goods
    },
    availability: {
      type: Boolean,
      default: true,
    },
    image: {
      type: String, // Cloudinary URL
    },
  },
  {
    timestamps: true,
  }
);

export const Product = mongoose.model("Product", productSchema);
