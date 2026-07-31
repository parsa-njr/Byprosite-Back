import { Router } from "express";
import * as advertisement from "../../controllers/advertisement/advertisement";
import * as files from "../../controllers/advertisement/files";
import { authMiddleware } from "../../middlewares/authMiddleware";
import { tryCatch } from "../../utils/tryCatch";
import { upload } from "../../middlewares/multer";
const router = Router();

// Upload a file for a specific ad
router.post(
  "/files/:advertisementId",

  upload.single("file"),
  authMiddleware({ allowedLevels: ["LevelTwoRegistration"] }),
  tryCatch(files.uploadFile)
);

// Get all attachments for a specific ad
router.get("/files/:advertisementId", files.getAttachments);

// Get a single attachment by ID

router.get("/files/:id", files.getAttachment);

// update an attachment

router.put(
  "/files/:id",

  upload.single("file"),
  authMiddleware({ allowedLevels: ["LevelTwoRegistration"] }),
  tryCatch(files.updateAttachment)
);

// Delete an attachment
router.delete(
  "/files/:id",

  authMiddleware({ allowedLevels: ["LevelTwoRegistration"] }),
  tryCatch(files.deleteAttachment)
);

export default router;
