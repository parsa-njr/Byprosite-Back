import { Request, Response } from "express";
import fs from "fs";
import path from "path";
import Advertisement from "../../models/advertisement/advertisement";
import AdvertisementAttachment, {
  AttachmentSegmentType,
  AttachmentType,
} from "../../models/advertisement/advertisementAttachment";
import { NotFoundError } from "../../errors/customErrors";

interface AuthenticatedRequest extends Request {
  user?: { id: number };
  file?: Express.Multer.File;
}

/**
 * ✅ Create (Upload)
 */
export const uploadFile = async (req: AuthenticatedRequest, res: Response) => {
  if (!req.file) return res.status(400).json({ message: "No file uploaded" });

  const advertisementId = parseInt(req.params.advertisementId, 10);
  if (isNaN(advertisementId))
    return res.status(400).json({ message: "Invalid advertisementId" });

  const userId = req.user?.id;
  if (!userId) return res.status(401).json({ message: "Unauthorized" });

  const adv = await Advertisement.findOne({
    where: { id: advertisementId, userId },
  });
  if (!adv) throw new NotFoundError("چنین آگهی یافت نشد");

  const segment = parseInt(req.body.segment as string, 10);
  const title = (req.body.title as string) || "";
  const description = (req.body.description as string) || "";

  if (isNaN(segment))
    return res.status(400).json({ message: "Invalid segment parameter" });

  const validSegments = Object.values(AttachmentSegmentType);
  const segmentType: AttachmentSegmentType = segment as AttachmentSegmentType;

  if (!validSegments.includes(segmentType))
    return res.status(400).json({ message: "Invalid AdvertisementSegment" });

  const ext = req.file.originalname.split(".").pop()?.toLowerCase();
  let type: AttachmentType = AttachmentType.Image;
  const map: Record<string, AttachmentType> = {
    zip: AttachmentType.Zip,
    rar: AttachmentType.Rar,
    pdf: AttachmentType.Pdf,
    xls: AttachmentType.Exel,
    xlsx: AttachmentType.Exel,
    doc: AttachmentType.Word,
    docx: AttachmentType.Word,
  };
  type = map[ext ?? ""] || AttachmentType.Image;

  const filePath = `Uplodeees/Advertismentsss/${advertisementId}/${req.file.filename}`;

  const attachment = await AdvertisementAttachment.create({
    AdvertisementId: advertisementId,
    Type: type,
    AdvertisementSegment: segmentType,
    Title: title,
    Description: description,
    FileName: req.file.filename,
    FilePath: filePath,
  });

  return res.status(200).json({
    message: "File uploaded and saved successfully",
    attachment,
  });
};

/**
 * ✅ Read all attachments for an advertisement
 */
export const getAttachments = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  const advertisementId = parseInt(req.params.advertisementId, 10);
  if (isNaN(advertisementId))
    return res.status(400).json({ message: "Invalid advertisementId" });

  const userId = req.user?.id;
  if (!userId) return res.status(401).json({ message: "Unauthorized" });

  const adv = await Advertisement.findOne({
    where: { id: advertisementId, userId },
  });
  if (!adv) throw new NotFoundError("چنین آگهی یافت نشد");

  const attachments = await AdvertisementAttachment.findAll({
    where: { AdvertisementId: advertisementId },
  });

  return res.status(200).json({ attachments });
};

/**
 * ✅ Read single attachment
 */
export const getAttachment = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) return res.status(400).json({ message: "Invalid id" });

  const attachment = await AdvertisementAttachment.findByPk(id);
  if (!attachment) throw new NotFoundError("Attachment not found");

  return res.status(200).json({ attachment });
};

/**
 * ✅ Update (title, description, or segment , or file)
 */
export const updateAttachment = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  const attachmentId = parseInt(req.params.id, 10);
  if (isNaN(attachmentId))
    return res.status(400).json({ message: "Invalid id" });

  const userId = req.user?.id;
  if (!userId) return res.status(401).json({ message: "Unauthorized" });

  // Get attachment + check ownership via advertisement
  const attachment = await AdvertisementAttachment.findOne({
    where: { id: attachmentId },
    include: [
      {
        model: Advertisement,
        as: "Advertisement", // ✅ required
        where: { userId },
      },
    ],
  });
  if (!attachment) throw new NotFoundError("Attachment not found or not yours");

  const { title, description, segment } = req.body;

  // Validate segment
  if (segment && !Object.values(AttachmentSegmentType).includes(segment))
    return res.status(400).json({ message: "Invalid segment type" });

  // Handle file replacement
  if (req.file) {
    // Delete old file if exists
    if (
      attachment.FilePath &&
      fs.existsSync(path.resolve(attachment.FilePath))
    ) {
      fs.unlinkSync(path.resolve(attachment.FilePath));
    }

    // Determine type based on new file extension
    const ext = req.file.originalname.split(".").pop()?.toLowerCase();
    const map: Record<string, AttachmentType> = {
      zip: AttachmentType.Zip,
      rar: AttachmentType.Rar,
      pdf: AttachmentType.Pdf,
      xls: AttachmentType.Exel,
      xlsx: AttachmentType.Exel,
      doc: AttachmentType.Word,
      docx: AttachmentType.Word,
    };
    const type = map[ext ?? ""] || AttachmentType.Image;

    // Update file info
    attachment.FileName = req.file.filename;
    attachment.FilePath = `Uplodeees/Advertismentsss/${attachment.AdvertisementId}/${req.file.filename}`;
    attachment.Type = type;
  }

  // Update other fields
  attachment.Title = title ?? attachment.Title;
  attachment.Description = description ?? attachment.Description;
  if (segment) attachment.AdvertisementSegment = segment;

  await attachment.save();

  return res.status(200).json({ message: "Attachment updated", attachment });
};

/**
 * ✅ Delete (with file removal)
 */
export const deleteAttachment = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  const attachmentId = Number(req.params.id);
  if (isNaN(attachmentId)) {
    return res.status(400).json({ message: "Invalid id" });
  }

  const userId = req.user?.id;
  if (!userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  // 1️⃣ Find the attachment joined with an advertisement owned by the user
  const attachment = await AdvertisementAttachment.findOne({
    where: { id: attachmentId },
    include: [
      {
        model: Advertisement,
        as: "Advertisement", // 👈 make sure this matches your model association alias
        where: { userId },
        required: true, // ensure only attachments belonging to this user's ad are found
      },
    ],
  });

  // 2️⃣ Check if found
  if (!attachment) {
    throw new NotFoundError("Attachment not found or not yours");
  }

  // 3️⃣ Delete file safely
  try {
    if (attachment.FilePath) {
      const filePath = path.resolve(attachment.FilePath);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }
  } catch (err) {
    console.error("File deletion failed:", err);
  }

  // 4️⃣ Delete the DB record
  await attachment.destroy();

  // 5️⃣ Done
  return res.status(200).json({ message: "Attachment deleted successfully" });
};

// assosiations

// AdvertisementAttachment.ts
AdvertisementAttachment.belongsTo(Advertisement, {
  foreignKey: "AdvertisementId",
  as: "Advertisement",
});

// Advertisement.ts
Advertisement.hasMany(AdvertisementAttachment, {
  foreignKey: "AdvertisementId",
  as: "Attachments",
});
