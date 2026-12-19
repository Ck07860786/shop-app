import express from "express";
import { protect } from "../middlewares/auth.middleware";
import {
  createSaleController,
  deleteSaleController,
  getSalesController,
} from "../controllers/sale.controller";

const router = express.Router();

router.use(protect);

router.post("/",protect, createSaleController);
router.get("/",protect, getSalesController);
router.delete("/:id",protect, deleteSaleController);

export default router;
