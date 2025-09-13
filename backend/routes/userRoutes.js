import express from 'express'
import { syncUserFromClerk } from "../controllers/userController.js";
import { requireAuthCustom } from '../middleware/authMiddleware.js';

const router = express.Router()

router.post("/sync", requireAuthCustom,syncUserFromClerk);


export default router