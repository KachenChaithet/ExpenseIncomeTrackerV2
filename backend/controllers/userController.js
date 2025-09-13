import { Clerk } from "@clerk/clerk-sdk-node";
import User from "../models/User.js";
import dotenv from 'dotenv';

dotenv.config();



const clerk = new Clerk({ secretKey: process.env.CLERK_SECRET_KEY });

export const syncUserFromClerk = async (req, res) => {
  try {
    const { clerkUserId } = req.body;

    // ดึง user จาก Clerk
    const clerkUser = await clerk.users.getUser(clerkUserId);


    const email = clerkUser.emailAddresses[0]?.emailAddress || null;

    if (!clerkUser || !email) {
      return res.json({ message: 'not found' })
    }






    // สร้าง fullname fallback ถ้าไม่มี firstName/lastName

    // สร้าง user ใน MongoDB
    const mongoUser = await User.create({
      clerkId: clerkUser.id,
      fullname: clerkUser.username,
      email,
    });

    res.status(201).json(mongoUser);
  } catch (error) {
    console.error("Error syncing user:", error);
    res.status(500).json({ error: error.message });
  }
};
