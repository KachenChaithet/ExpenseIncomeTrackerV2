import express from 'express'
import { requireAuthCustom } from '../middleware/authMiddleware.js';
import { getDashboard } from '../controllers/dashboardController.js';

const router = express.Router()

router.get("/get", requireAuthCustom, getDashboard);


export default router