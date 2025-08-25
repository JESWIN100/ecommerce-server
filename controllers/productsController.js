import { cloudinaryInstance } from "../config/cloudinaryConfig.js";
import { Product } from "../models/productSchema.js";
import { asyncHandler } from "../utils/asyncHandler.js";


export const createProduct = asyncHandler(async (req, res) => {
  const {
    name,
    brand,
    price,
    discountPrice,
    weight,
    description,
    category,
    rating,
    discount,
    stockQuantity,
    expiryDate,
    availability, // e.g., 'In Stock' or 'Out of Stock'
  } = req.body;

  // Validation check
  if (!name || !price || !discountPrice || !weight || !brand || !stockQuantity) {
    return res.status(400).json({ msg: "Please fill in all required fields" });
  }

  // Upload image to Cloudinary if provided
  let imageUrl = "";
  if (req.file) {
    const result = await cloudinaryInstance.uploader.upload(req.file.path, {
      folder: "supermarket_products",
    });
    imageUrl = result.secure_url;
  }

  const newProduct = new Product({
    name,
    brand,
    price,
    discountPrice,
    weight,
    description,
    category,
    stockQuantity,
    expiryDate,
    availability,
    image: imageUrl,
  });

  await newProduct.save();
  res.status(201).json({
    message: "Supermarket product created successfully",
    product: newProduct,
  });
});






export const getAllProducts = asyncHandler(async (req, res) => {
  const products = await Product.find();
  res.status(200).json(products);
});


export const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.status(200).json(product);
});



export const updateProduct = asyncHandler(async (req, res) => {
  const {
    name,
    price,
    discountPrice,
    weight,
    description,
    category,
    rating,
    restaurant,
    discount,
    ingredients,
    availability,
  } = req.body;

  const product = await Product.findById(req.params.id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  // Upload new image if provided
  let imageUrl = product.image;
  if (req.file) {
    const result = await cloudinaryInstance.uploader.upload(req.file.path, {
      folder: "product_images",
    });
    imageUrl = result.secure_url;
  }

  // Update fields
  product.name = name || product.name;
  product.price = price || product.price;
  product.discountPrice = discountPrice || product.discountPrice;
  product.weight = weight || product.weight;
  product.description = description || product.description;
  product.category = category || product.category;
  product.rating = rating || product.rating;
  product.restaurant = restaurant || product.restaurant;
  product.discount = discount || product.discount;
  product.ingredients = ingredients || product.ingredients;
  product.availability = availability !== undefined ? availability : product.availability;
  product.image = imageUrl;

  const updatedProduct = await product.save();
  res.status(200).json({ message: "Product updated successfully", product: updatedProduct });
});


export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  await product.deleteOne();
  res.status(200).json({ message: "Product deleted successfully" });
});



export const searchProducts = asyncHandler(async (req, res) => {
  const { query } = req.query; // Get the search term from ?query=something

  if (!query || query.trim() === "") {
    return res.status(400).json({ message: "Search query is required" });
  }

  // Case-insensitive search on name, brand, or category
  const products = await Product.find({
    $or: [
      { name: { $regex: query, $options: "i" } },
      { brand: { $regex: query, $options: "i" } },
      { category: { $regex: query, $options: "i" } }
    ]
  });

  res.status(200).json({
    results: products.length,
    products
  });
});



export const getProductByCategory = asyncHandler(async (req, res) => {
  const { category } = req.params;

  // Case-insensitive search
  const product = await Product.find({
    category: { $regex: new RegExp(`^${category}$`, 'i') }
  });

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.status(200).json(product);
});
