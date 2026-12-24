import express from "express";
import { protect } from "../middlewares/auth.middleware";
import {
  getBusinessController,
  upsertBusinessController,
} from "../controllers/business.controller";

const router = express.Router();

router.use(protect);

router.get("/", getBusinessController);
router.post("/", upsertBusinessController);
router.put("/", upsertBusinessController);

export default router;
