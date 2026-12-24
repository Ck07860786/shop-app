import express from "express";
import { protect } from "../middlewares/auth.middleware";
import { requireBusiness } from "../middlewares/business.middleware";
import {
  createSaleController,
  deleteSaleController,
  getSalesController,
} from "../controllers/sale.controller";

const router = express.Router();

router.use(protect, requireBusiness);

router.post("/", createSaleController);
router.get("/", getSalesController);
router.delete("/:id", deleteSaleController);

export default router;
