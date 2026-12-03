import express from "express";
import {
  createProductController,
  deleteProductController,
  getProductsController,
  updateProductController,
} from "../controllers/product.controller";
import { protect } from "../middlewares/auth.middleware";

const router = express.Router();

router.post("/products", protect, createProductController);
router.get("/products", protect, getProductsController);
router.patch("/products/:id", protect, updateProductController);
router.delete("/products/:id", protect, deleteProductController);

export default router;
