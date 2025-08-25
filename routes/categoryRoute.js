import express from "express"
import { upload } from "../config/multer.js"
import { createCategory, deleteCategory, editCategrory, getallCategory } from "../controllers/categoryContrtoller.js"

const router=express.Router()


router.post('/createCategory',upload.single('image'),createCategory)
router.get('/getallcategory',getallCategory)
router.put('/update-category/:id',upload.single('image'),editCategrory)
router.delete('/delete-Category/:id',deleteCategory)

export  default router
