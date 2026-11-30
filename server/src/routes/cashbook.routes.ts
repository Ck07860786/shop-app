import express from "express";
import { protect } from "../middlewares/auth.middleware";
import { createEntry, deleteEntry, getEntries, updateEntry } from "../controllers/cashbook.controller";

const router = express.Router();

router.post('/entries',protect,createEntry)
router.get('/entries',protect,getEntries)
router.patch('/entries/:id', protect, updateEntry);
router.delete("/entries/:id", protect, deleteEntry);
export default router;
