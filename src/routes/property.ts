import { Router } from "express";
import * as property from "../controllers/property";
import { tryCatch } from "../utils/tryCatch";

const router = Router();

// GET item properties + values
router.get(
  "/property/:itemId/:advertisementId",
  tryCatch(property?.getItemProperties)
);
router.put(
  "/property/:itemId/:advertisementId",
  tryCatch(property?.updateItemProperties)
);



export default router;
