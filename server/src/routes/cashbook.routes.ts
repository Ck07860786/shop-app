import express from "express";
import { protect } from "../middlewares/auth.middleware";
import { requireBusiness } from "../middlewares/business.middleware";
import { createEntry, deleteEntry, getEntries, updateEntry } from "../controllers/cashbook.controller";

const router = express.Router();

router.use(protect, requireBusiness);

router.post('/entries', createEntry);
router.get('/entries', getEntries);
router.patch('/entries/:id', updateEntry);
router.delete("/entries/:id", deleteEntry);
export default router;
