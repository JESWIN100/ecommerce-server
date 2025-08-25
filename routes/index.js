import express from "express";
import productRoute from './productRoute.js'
import caegoryRoute from './categoryRoute.js'
import cartyRoute from './cartRoute.js'
import userRoute from './userRoute.js'
const v1Router=express.Router()


v1Router.use('/product',productRoute)
v1Router.use('/category',caegoryRoute)
v1Router.use('/cart',cartyRoute)
v1Router.use('/user',userRoute)
export default v1Router



