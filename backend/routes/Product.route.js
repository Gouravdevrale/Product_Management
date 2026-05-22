import express from "express";
import { createProduct, deleteProduct, getAllProducts, getSingleProduct, updateProduct } from "../controllers/Product.controller.js";
import protect from "../middelleware/Auth.middelleware.js";

const router = express.Router();

router.post("/product",protect, createProduct)
router.get("/product/:id", getSingleProduct)
router.get("/products", getAllProducts)
router.put("/product/:id", protect,updateProduct)
router.delete("/product/:id", protect,deleteProduct)

export default router;