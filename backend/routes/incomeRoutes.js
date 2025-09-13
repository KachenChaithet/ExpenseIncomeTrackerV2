import express from 'express'
import { requireAuthCustom } from '../middleware/authMiddleware.js';
import { addIncome, deleteIncome, downloadIncomeExcel, getAllIncome } from '../controllers/incomeController.js';

const router = express.Router()

router.post("/add", requireAuthCustom,addIncome);
router.get("/get", requireAuthCustom,getAllIncome);
router.get("/downloadexcal", requireAuthCustom,downloadIncomeExcel);
router.delete("/:id", requireAuthCustom,deleteIncome);


export default router