import { Router } from "express";
import globalRoutes from "./global";
import advertisement from "./advertisement/advertisement";
import file from "./advertisement/file";
import timing from "./advertisement/advertisementTiming";
import property from "./property";
import userRoutes from "./user";

const router = Router();

// global routes
router.use("/globals", globalRoutes);

// user routes
router.use("/user", userRoutes);

// normal routes
router.use("/", advertisement, property, timing , file);
export default router;
