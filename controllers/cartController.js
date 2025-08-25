import { Cart } from "../models/cartSchema.js";
import { Product } from "../models/productSchema.js";
import { asyncHandler } from "../utils/asyncHandler.js";


export const addToCart = asyncHandler(async (req, res) => {
  const { productId, quantity } = req.body;
  const userId = req.user.id;


  const product = await Product.findById(productId);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  let cart = await Cart.findOne({ userId });

  if (!cart) {
    cart = new Cart({
      userId,
      items: [],
      totalPrice: 0,
    });
  }

  const existingItem = cart.items.find(
    (item) => item.productId.toString() === productId
  );

  if (existingItem) {
    existingItem.quantity += Number(quantity);
  } else {
    cart.items.push({
      productId,
      name: product.name,
      price: product.discountPrice || product.price,
      image: product.image,
      quantity: Number(quantity),
    });
  }

  // Recalculate total
  cart.totalPrice = cart.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  await cart.save();

  res.status(200).json({
    success: true,
    message: "Cart updated successfully",
    cart,
  });
});


export const getCart = asyncHandler(async (req, res) => {

  
  const cart = await Cart.findOne({ userId: req.user.id });
  if (!cart) {
    return res.status(200).json({ items: [], totalPrice: 0 });
  }
  res.status(200).json(cart);
});



export const updateCartItem = asyncHandler(async (req, res) => {
  const { productId } = req.params;
  const { quantity } = req.body;
  
  

  const cart = await Cart.findOne({ userId: req.user.id });
  if (!cart) return res.status(404).json({ message: "Cart not found" });

  const item = cart.items.find(
  (item) => item._id.toString() === productId
);

  if (!item) return res.status(404).json({ message: "Item not found in cart" });

  item.quantity = Number(quantity);
  cart.totalPrice = cart.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  await cart.save();
  res.status(200).json({ message: "Item updated", cart });
});


export const removeCartItem = asyncHandler(async (req, res) => {
  const { id } = req.params; // This could be productId or cartItemId

  const cart = await Cart.findOne({ userId: req.user.id });
  if (!cart) {
    return res.status(404).json({ message: "Cart not found" });
  }

  const initialLength = cart.items.length;

  cart.items = cart.items.filter(
    (item) =>
      item.productId.toString() !== id && item._id.toString() !== id
  );

  if (cart.items.length === initialLength) {
    return res.status(404).json({ message: "Item not found in cart" });
  }

  cart.totalPrice = cart.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  await cart.save();

  res.status(200).json({ message: "Item removed successfully", cart });
});



export const clearCart = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ userId: req.user.id });
  if (!cart) return res.status(404).json({ message: "Cart not found" });

  cart.items = [];
  cart.totalPrice = 0;

  await cart.save();
  res.status(200).json({ message: "Cart cleared", cart });
});
