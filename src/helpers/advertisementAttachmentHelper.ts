import { Op } from "sequelize";
import AdvertisementAttachment, {
  AttachmentType,
  AttachmentSegmentType,
} from "../models/advertisement/advertisementAttachment";

export async function getAdvertisementAttachments(
  advertisementId: number,
  options?: {
    types?: AttachmentType[];
    segments?: AttachmentSegmentType[];
  }
) {
//   if (!advertisementId) throw new Error("آی‌دی آگهی معتبر نیست");

  const where: any = { AdvertisementId: advertisementId };

  if (options?.types?.length) {
    where.Type = { [Op.in]: options.types };
  }

  if (options?.segments?.length) {
    where.AdvertisementSegment = { [Op.in]: options.segments };
  }

  return AdvertisementAttachment.findAll({
    where,
    order: [["createdAt", "DESC"]],
  });
}
