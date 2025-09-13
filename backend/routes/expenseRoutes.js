import express from 'express'
import { requireAuthCustom } from '../middleware/authMiddleware.js';
import { addExpense, deleteExpense, downloadExpenseExcel, getAllExpense } from '../controllers/ExpenseController.js';

const router = express.Router()

router.post("/add", requireAuthCustom, addExpense);
router.get("/get", requireAuthCustom, getAllExpense);
router.get("/downloadexcal", requireAuthCustom, downloadExpenseExcel);
router.delete("/:id", requireAuthCustom, deleteExpense);


export default router