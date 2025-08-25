import express from "express"
import { addToCart, clearCart, getCart, removeCartItem, updateCartItem } from "../controllers/cartController.js";
import { verifyUserToken } from "../middleware/verifyUserToken.js";

const router=express.Router()



router.post("/add", verifyUserToken,addToCart);


// Get current user's cart
router.get("/get",verifyUserToken, getCart);

// Update quantity of an item in the cart
router.put("/update/:productId",verifyUserToken, updateCartItem);

// Remove an item from the cart
router.delete("/remove/:id",verifyUserToken, removeCartItem);

// Clear entire cart
router.delete("/clear", clearCart);
export  default router
