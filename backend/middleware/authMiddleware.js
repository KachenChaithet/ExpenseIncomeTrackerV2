import { verifyToken } from "@clerk/clerk-sdk-node";
import dotenv from "dotenv";
dotenv.config();

export const requireAuthCustom = async (req, res, next) => {
    try {
        const token = req.headers.token; // token จาก frontend
        if (!token) return res.status(401).json({ error: "Unauthorized" });

        // ตรวจสอบ token
        const session = await verifyToken(token, { secretKey: process.env.CLERK_SECRET_KEY });

        if (!session || !session.sub) {
            return res.status(401).json({ error: "Unauthorized" });
        }

        req.userId = session.sub; // attach userId ให้ route
        console.log('pass auth');
        
        next();
    } catch (error) {
        console.error("Auth error:", error);
        res.status(401).json({ error: "Unauthorized" });
    }
};
