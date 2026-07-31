import { Router } from "express";
import * as timing from "../../controllers/advertisement/advertisementTiming";
import { authMiddleware } from "../../middlewares/authMiddleware";
import { tryCatch } from "../../utils/tryCatch";

const router = Router();

// create advertisement timing
router.post(
  "/advertisement/:id/timing",
  authMiddleware({ allowedLevels: ["LevelTwoRegistration"] }),
  tryCatch(timing.createAdvertisementTiming)
);

router.put(
  "/advertisement/timing/:timingId",
  authMiddleware({ allowedLevels: ["LevelTwoRegistration"] }),
  tryCatch(timing.editAdvertisementTiming)
);

export default router;
