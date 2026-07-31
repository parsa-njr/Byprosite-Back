import { Router } from "express";
import { tryCatch } from "../utils/tryCatch";
// import { updateUserProfile } from "../controllers/user";
import { authMiddleware } from "../middlewares/authMiddleware";

const router = Router();

// Update user profile (requires authentication)
// router.put("/profile", authMiddleware(), tryCatch(updateUserProfile));

export default router;

