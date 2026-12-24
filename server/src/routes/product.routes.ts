import express from "express";
import {
  createProductController,
  deleteProductController,
  getProductsController,
  updateProductController,
} from "../controllers/product.controller";
import { protect } from "../middlewares/auth.middleware";
import { requireBusiness } from "../middlewares/business.middleware";

const router = express.Router();

router.use(protect, requireBusiness);

router.post("/products", createProductController);
router.get("/products", getProductsController);
router.patch("/products/:id", updateProductController);
router.delete("/products/:id", deleteProductController);

export default router;
