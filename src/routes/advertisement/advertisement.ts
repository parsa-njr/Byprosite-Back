import { Router } from "express";
import * as advertisement from "../../controllers/advertisement/advertisement";
import { authMiddleware } from "../../middlewares/authMiddleware";
import { tryCatch } from "../../utils/tryCatch";
import { upload } from "../../middlewares/multer";
const router = Router();

// get  advertisement with the diffrent access level and diffrednt response
// test
router.get(
  "/advertisement/:id",
  authMiddleware({
    allowedLevels: ["LevelOneRegistration", "LevelTwoRegistration"],
  }),
  tryCatch(advertisement.getSingleAdvertisement)
);

// get or create advertisement
router.post(
  "/advertisement/:id",
  authMiddleware({ allowedLevels: ["LevelTwoRegistration"] }),
  tryCatch(advertisement.getOrCreateSingleAdvertisement)
);

// update advertisement
router.put(
  "/advertisement/:id",
  authMiddleware({ allowedLevels: ["LevelTwoRegistration"] }),
  tryCatch(advertisement.updateAdvertisement)
);

// delete advertisement
router.delete(
  "/advertisement/:id",
  authMiddleware({ allowedLevels: ["LevelTwoRegistration"] }),
  tryCatch(advertisement.deleteAdvertisement)
);

// get all user advertisements
router.get(
  "/advertisement",
  authMiddleware({ allowedLevels: ["LevelTwoRegistration"] }),
  tryCatch(advertisement.getAllUserAdvertisements)
);

// exploring all advertisements
router.post(
  "/explore/advertisement",
  tryCatch(advertisement.exploreAdvertisements)
);

// router.post(
//   "/upload/:advertisementId",

//   upload.single("file"),
//   authMiddleware({ allowedLevels: ["LevelTwoRegistration"] }),
//   tryCatch(advertisement.uploadFile)
// );

export default router;
