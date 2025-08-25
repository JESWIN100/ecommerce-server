import express from "express"
import { upload } from "../config/multer.js"
import { createProduct, deleteProduct, getAllProducts, getProductByCategory, getProductById, searchProducts, updateProduct } from "../controllers/productsController.js"


const router=express.Router()


 router.post('/create',upload.single('image'),createProduct)
router.get("/", getAllProducts);
router.get("/getbyid/:id", getProductById);
router.put("/update/:id", upload.single("image"), updateProduct);
router.delete("/delete/:id", deleteProduct);
router.get("/search", searchProducts);
router.get("/getbycategory/:category", getProductByCategory);

export  default router
