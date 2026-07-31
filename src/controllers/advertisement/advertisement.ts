// controllers/advertisementController.ts
import { Request, Response } from "express";
import { addDays } from "date-fns";
import { Op } from "sequelize";
import fs from "fs";
import path from "path";
import Advertisement from "../../models/advertisement/advertisement";
import { updateAdvertisementSchema } from "../../validations/advertisement/advertisement";
import {
  UnprocessableEntityError,
  NotFoundError,
  ForbiddenError,
} from "../../errors/customErrors";
import AdvertisementTiming, {
  TypeOfTime,
} from "../../models/advertisement/advertisementTiming";
import AdvertisementAttachment, {
  AttachmentType,
  AttachmentSegmentType,
} from "../../models/advertisement/advertisementAttachment";
import { paginate } from "../../utils/paginate"; // فرض: تابع paginate داری
import dotenv from "dotenv";
import { getItemPropertiesData } from "../../helpers/propertyHelper";
import { getAdvertisementAttachments } from "../../helpers/advertisementAttachmentHelper";
import { JwtPayload } from "jsonwebtoken";
import { enrichAdsWithMainImageUrl } from "../../helpers/singleAttachmetsHelper";
dotenv.config();

// تایپ درخواست با یوزر
interface AuthenticatedRequest extends Request {
  user?: { id: number };
  file?: Express.Multer.File; // ✅ add this line
}

interface AdvertisementTimingAttributes {
  id: number;
  advertisementId: number;
  typeOfTime?: TypeOfTime | null; // Auto، Periodic، یا SpecificTime
  numberOfTimes?: number | null; // فقط برای Periodic
  startDate?: Date | null; // فقط SpecificTime یا حالت پیش‌فرض
  endDate?: Date | null; // فقط SpecificTime یا حالت پیش‌فرض
  startDay?: number | null; // فقط Periodic
  endDay?: number | null; // فقط Periodic
  renewal?: number | null; // فقط SpecificTime یا پیش‌فرض (0 یا 1)
  createdAt?: Date;
  updatedAt?: Date;
}

// get or create the advertisement
export const getSingleAdvertisement = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  const { id } = req.params;
  const userId = req.user?.id;

  const adv = await Advertisement.findOne({ where: { id } });
  if (!adv) throw new NotFoundError("چنین آگهی یافت نشد");

  let properties = null;

  if (adv?.itemId && id) {
    properties = await getItemPropertiesData(Number(adv.itemId), Number(id));
  }

  const attachments = await getAdvertisementAttachments(Number(id));

  return res.json({
    data: adv,
    properties,
    attachments,
    success: true,
  });
};
// get or create the advertisement
export const getOrCreateSingleAdvertisement = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  const { id } = req.params;
  const userId = req.user?.id;

  // اگر id=0 باشه → ایجاد پیش‌نویس جدید
  if (parseInt(id, 10) === 0) {
    const draft = await Advertisement.create({
      categoryId: 1,
      groupId: 1,
      itemId: 1,
      productDesc: "",
      status: 0, // پیش‌فرض Draft
      buySell: "",
      title: "",
      description: "",
      environmentalProperties: "",
      allowedQuantityForOrder: 0,
      advertismentAmount: 0,
      grossWeight: 0,
      netWeight: 0,
      pricingRateAtTimeOfRegistration: 0,
      unitOfMeasurementId: 1,
      finalPrice: 0,
      unitId: "unit",
      unitPriceType: 0, // پیش‌فرض FixedPrice
      priceOfUnit: 0,
      currencyUnit: 0, // پیش‌فرض Rial
      sendUnitPrice: false,
      visiting: false,
      isDraft: true,
      userId,
      statusDescription: "",
      chat: false,
      version: 1,
    });

    return res.json({ data: draft, success: true });
  }

  // گرفتن آگهی فقط برای کاربر خودش
  const adv = await Advertisement.findOne({ where: { id, userId } });
  if (!adv) throw new NotFoundError("چنین آگهی یافت نشد");

  return res.json({ data: adv, success: true });
};

// update the advertisement
export const updateAdvertisement = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  const { id } = req.params;
  const userId = req.user?.id;

  console.log(req.body);

  // 1️⃣ ولیدیشن با Joi
  const { error, value } = updateAdvertisementSchema.validate(req.body);
  if (error) {
    const errorMessage = error.details.map((e) => e.message).join(", ");
    throw new UnprocessableEntityError(errorMessage);
  }

  // 2️⃣ پیدا کردن آگهی فقط برای کاربر خودش
  const adv = await Advertisement.findOne({ where: { id, userId } });
  if (!adv) throw new NotFoundError("چنین آگهی یافت نشد");

  // 3️⃣ آپدیت مقادیر آگهی
  adv.set(value);
  await adv.save();

  // 4️⃣ مدیریت AdvertisementTiming
  // if (value.timing) {
  //   const timingData = value.timing;

  //   let advTiming = await AdvertisementTiming.findOne({
  //     where: { advertisementId: adv.id },
  //   });

  //   const timingPayload: Partial<AdvertisementTiming> = {
  //     typeOfTime: timingData.typeOfTime,
  //   };

  //   switch (timingData.typeOfTime) {
  //     case TypeOfTime.Auto:
  //       {
  //         const start = timingData.startDate
  //           ? new Date(timingData.startDate)
  //           : new Date();
  //         timingPayload.startDate = start;

  //         let end = addDays(start, 10);

  //         // فقط اگر قبلاً تمدید نشده باشد
  //         if (timingData.renewal === 1 && advTiming?.renewal !== 1) {
  //           end = addDays(end, 5);
  //         }

  //         timingPayload.endDate = end;
  //         timingPayload.renewal = timingData.renewal ?? 0;

  //         timingPayload.numberOfTimes = null;
  //         timingPayload.startDay = null;
  //         timingPayload.endDay = null;
  //       }
  //       break;

  //     case TypeOfTime.SpecificTime:
  //       {
  //         if (!timingData.startDate || !timingData.endDate) {
  //           throw new UnprocessableEntityError(
  //             "برای نوع SpecificTime، startDate و endDate الزامی هستند"
  //           );
  //         }
  //         timingPayload.startDate = new Date(timingData.startDate);
  //         timingPayload.endDate = new Date(timingData.endDate);
  //         timingPayload.renewal = null;
  //         timingPayload.numberOfTimes = null;
  //         timingPayload.startDay = null;
  //         timingPayload.endDay = null;
  //       }
  //       break;

  //     case TypeOfTime.Periodic:
  //       {
  //         if (
  //           timingData.numberOfTimes === undefined ||
  //           timingData.startDay === undefined ||
  //           timingData.endDay === undefined
  //         ) {
  //           throw new UnprocessableEntityError(
  //             "برای نوع Periodic، numberOfTimes، startDay و endDay الزامی هستند"
  //           );
  //         }
  //         timingPayload.numberOfTimes = timingData.numberOfTimes;
  //         timingPayload.startDay = timingData.startDay;
  //         timingPayload.endDay = timingData.endDay;
  //         timingPayload.startDate = null;
  //         timingPayload.endDate = null;
  //         timingPayload.renewal = null;
  //       }
  //       break;

  //     default:
  //       throw new UnprocessableEntityError("نوع زمان‌بندی نامعتبر است");
  //   }

  //   if (advTiming) {
  //     advTiming.set(timingPayload);
  //     await advTiming.save();
  //   } else {
  //     await AdvertisementTiming.create({
  //       advertisementId: adv.id,
  //       ...timingPayload,
  //     });
  //   }
  // }

  return res.json({ data: adv, success: true });
};

// get all the user advertisements
export const getAllUserAdvertisements = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  const userId = req.user?.id;
  if (!userId) throw new NotFoundError("کاربر وارد نشده");

  // دریافت status از query parameters
  const statusParam = req.query.status;
  let status: number | undefined = undefined;

  if (statusParam !== undefined && statusParam !== null && statusParam !== '') {
    const parsedStatus = parseInt(statusParam as string, 10);
    if (!isNaN(parsedStatus)) {
      status = parsedStatus;
    }
  }

  // ساخت شرط where
  const where: any = { userId };
  
  // اگر status مشخص شده باشد، آن را به where اضافه می‌کنیم
  if (status !== undefined) {
    where.status = status;
  }

  const ads = await paginate(req, Advertisement, {
    where,
    order: [["createdAt", "DESC"]],
  });

  if (!ads) throw new NotFoundError("آگهی یافت نشد");

  return res.json({ data: ads, success: true });
};

// exploring all advertisements
export const exploreAdvertisements = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  // فقط فیلدهای ضروری برای نمایش عمومی
  const attributes = ["id", "title", "description", "chat"];

  // گرفتن فیلترها از body
  const { categories, groups, items, search, fromDate, toDate, type } =
    req.body;

  // ساخت شرط where به صورت داینامیک
  const where: any = {};

  if (categories && Array.isArray(categories) && categories.length > 0) {
    where.categoryId = { [Op.in]: categories };
  }

  if (groups && Array.isArray(groups) && groups.length > 0) {
    where.groupId = { [Op.in]: groups };
  }

  if (items && Array.isArray(items) && items.length > 0) {
    where.itemId = { [Op.in]: items };
  }

  if (type && ["buy", "sell"].includes(type.trim().toLowerCase())) {
    where.buySell = type.trim().toLowerCase();
  }

  if (search && typeof search === "string" && search.trim() !== "") {
    where[Op.or] = [
      { title: { [Op.like]: `%${search.trim()}%` } },
      { description: { [Op.like]: `%${search.trim()}%` } },
    ];
  }

  if (fromDate && toDate) {
    where.createdAt = { [Op.between]: [new Date(fromDate), new Date(toDate)] };
  }

  // استفاده از paginate که خودش page و limit رو مدیریت می‌کنه
  const ads = await paginate(req, Advertisement, {
    where,
    order: [["createdAt", "DESC"]],
    attributes,
  });

  if (!ads) throw new NotFoundError("آگهی یافت نشد");

  const jsonAds = Array.isArray(ads)
    ? JSON.parse(JSON.stringify(ads))
    : JSON.parse(JSON.stringify(ads.data ?? []));

  const finalData = await enrichAdsWithMainImageUrl(jsonAds);

  return res.json({
    success: true,
    finalData,
  });
};

export const uploadFile = async (req: AuthenticatedRequest, res: Response) => {
  if (!req.file) {
    return res.status(400).json({ message: "No file uploaded" });
  }

  const advertisementId = parseInt(req.params.advertisementId, 10);
  if (isNaN(advertisementId)) {
    return res.status(400).json({ message: "Invalid advertisementId" });
  }

  const userId = req.user?.id;
  if (!userId) return res.status(401).json({ message: "Unauthorized" });

  const adv = await Advertisement.findOne({
    where: { id: advertisementId, userId },
  });
  if (!adv) throw new NotFoundError("چنین آگهی یافت نشد");

  // ---- Get query params ----
  const segment = parseInt(req.query.segment as string, 10);
  const title = (req.query.title as string) || "";
  const description = (req.query.description as string) || "";

  // Debug logging (remove in production)
  console.log("Query params:", { segment, title, description });
  console.log("Segment type:", typeof segment);

  // ---- Validate segment ----
  if (isNaN(segment)) {
    return res.status(400).json({
      message: "Invalid segment parameter",
      details: "Segment must be a valid number",
    });
  }

  // Convert to AttachmentSegmentType and validate
  const segmentType: AttachmentSegmentType = segment as AttachmentSegmentType;

  const validSegments = [
    AttachmentSegmentType.MainImage,

    AttachmentSegmentType.Images,
    AttachmentSegmentType.Physical,
    AttachmentSegmentType.Chemical,
    AttachmentSegmentType.Enviromental,
    AttachmentSegmentType.SpecialForm,
  ];

  if (!validSegments.includes(segmentType)) {
    return res.status(400).json({
      message: "Invalid AdvertisementSegment",
      details: `Segment must be one of: ${validSegments.join(", ")}`,
      received: segment,
    });
  }

  // ---- Detect type based on extension ----
  const ext = req.file.originalname.split(".").pop()?.toLowerCase();
  let type: AttachmentType = AttachmentType.Image;

  switch (ext) {
    case "zip":
      type = AttachmentType.Zip;
      break;
    case "rar":
      type = AttachmentType.Rar;
      break;
    case "pdf":
      type = AttachmentType.Pdf;
      break;
    case "xls":
    case "xlsx":
      type = AttachmentType.Exel;
      break;
    case "doc":
    case "docx":
      type = AttachmentType.Word;
      break;
    case "jpg":
    case "jpeg":
    case "png":
    case "gif":
    case "webp":
      type = AttachmentType.Image;
      break;
    default:
      type = AttachmentType.Image; // default to image
  }

  // ---- Save to DB ----
  try {
    const attachment = await AdvertisementAttachment.create({
      AdvertisementId: advertisementId,
      Type: type,
      AdvertisementSegment: segmentType,
      Title: title,
      Description: description,
      FileName: req.file.filename,
      FilePath: `Uplodeees/Advertismentsss/${advertisementId}/${req.file.filename}`,
    });

    return res.status(200).json({
      message: "File uploaded and saved successfully",
      filePath: `/Uplodeees/Advertismentsss/${advertisementId}/${req.file.filename}`,
      attachment,
    });
  } catch (error) {
    console.error("Error saving attachment:", error);
    return res.status(500).json({
      message: "Error saving file information to database",
    });
  }
};

// delete advertisement
export const deleteAdvertisement = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  const { id } = req.params;
  const userId = req.user?.id;

  if (!userId) {
    throw new NotFoundError("کاربر وارد نشده");
  }

  // 1️⃣ پیدا کردن آگهی فقط برای کاربر خودش
  // ابتدا بررسی می‌کنیم که آگهی وجود دارد یا نه
  const adv = await Advertisement.findOne({ where: { id } });
  if (!adv) {
    throw new NotFoundError("چنین آگهی یافت نشد");
  }

  // 2️⃣ بررسی مالکیت آگهی - فقط کاربر خودش می‌تواند حذف کند
  if (adv.userId !== userId) {
    throw new ForbiddenError("شما اجازه حذف این آگهی را ندارید");
  }

  const advertisementId = Number(id);

  // 3️⃣ پیدا کردن تمام attachments مرتبط با این آگهی
  const attachments = await AdvertisementAttachment.findAll({
    where: { AdvertisementId: advertisementId },
  });

  // 4️⃣ حذف فایل‌های فیزیکی
  for (const attachment of attachments) {
    try {
      if (attachment.FilePath) {
        const filePath = path.resolve(attachment.FilePath);
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }
      }
    } catch (err) {
      console.error(`File deletion failed for attachment ${attachment.id}:`, err);
      // ادامه می‌دهیم حتی اگر حذف فایل خطا بدهد
    }
  }

  // 5️⃣ حذف تمام attachments از دیتابیس
  await AdvertisementAttachment.destroy({
    where: { AdvertisementId: advertisementId },
  });

  // 6️⃣ حذف AdvertisementTiming مرتبط
  await AdvertisementTiming.destroy({
    where: { advertisementId: advertisementId },
  });

  // 7️⃣ حذف پوشه فایل‌ها (اگر وجود داشته باشد)
  try {
    const folderPath = path.resolve(`Uplodeees/Advertismentsss/${advertisementId}`);
    if (fs.existsSync(folderPath)) {
      fs.rmSync(folderPath, { recursive: true, force: true });
    }
  } catch (err) {
    console.error(`Folder deletion failed for advertisement ${advertisementId}:`, err);
    // ادامه می‌دهیم حتی اگر حذف پوشه خطا بدهد
  }

  // 8️⃣ حذف آگهی از دیتابیس
  await adv.destroy();

  // 9️⃣ پاسخ موفقیت
  return res.status(200).json({
    success: true,
    message: "آگهی با موفقیت حذف شد",
  });
};
