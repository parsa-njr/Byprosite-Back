import { Response, Request } from "express";
import { timingSchema } from "../../validations/advertisement/timing";
import Advertisement from "../../models/advertisement/advertisement";
import AdvertisementTiming from "../../models/advertisement/advertisementTiming";
import {
  UnprocessableEntityError,
  NotFoundError,
} from "../../errors/customErrors";
import { addDays } from "date-fns";

interface AuthenticatedRequest extends Request {
  user?: { id: number };
}

// -------------------------
// ایجاد زمان‌بندی جدید
// -------------------------
export const createAdvertisementTiming = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  const { error, value } = timingSchema.validate(req.body, {
    abortEarly: false,
  });
  if (error) {
    const errorMessage = error.details.map((e) => e.message).join(", ");
    throw new UnprocessableEntityError(errorMessage);
  }

  const {
    typeOfTime,
    startDate,
    numberOfDays,
    numberOfTimes,
    validityDays,
    intervalBetweenTimes,
  } = value;

  const advertisementId = parseInt(req.params.id, 10);
  if (isNaN(advertisementId)) {
    return res.status(400).json({ error: "شناسه آگهی نامعتبر است" });
  }

  const userId = req?.user?.id;
  const adv = await Advertisement.findOne({
    where: { id: advertisementId, userId },
  });
  if (!adv) throw new NotFoundError("چنین آگهی‌ای یافت نشد");

  const finalStartDate = new Date(startDate);
  let finalEndDate: Date | null = null;

  if (typeOfTime === 0) {
    finalEndDate = addDays(finalStartDate, numberOfDays);
  } else if (typeOfTime === 1) {
    const totalDuration =
      (validityDays + intervalBetweenTimes) * (numberOfTimes - 1) +
      validityDays;
    finalEndDate = addDays(finalStartDate, totalDuration);
  }

  if (!finalEndDate || isNaN(finalEndDate.getTime())) {
    return res.status(400).json({ error: "محاسبه تاریخ پایان نامعتبر است" });
  }

  const advTiming = await AdvertisementTiming.create({
    advertisementId,
    typeOfTime,
    numberOfTimes: numberOfTimes ?? null,
    numberOfDays: numberOfDays ?? null,
    validityDays: validityDays ?? null,
    intervalBetweenTimes: intervalBetweenTimes ?? null,
    startDate: finalStartDate,
    endDate: finalEndDate,
    renewal: 0,
  });

  return res.status(201).json({
    success: true,
    message: "زمان‌بندی آگهی با موفقیت ثبت شد ",
    data: advTiming,
  });
};

// -------------------------
//  ویرایش زمان‌بندی
// -------------------------
export const editAdvertisementTiming = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  const { error, value } = timingSchema.validate(req.body, {
    abortEarly: false,
  });
  if (error) {
    const errorMessage = error.details.map((e) => e.message).join(", ");
    throw new UnprocessableEntityError(errorMessage);
  }

  const {
    typeOfTime,
    startDate,
    numberOfDays,
    numberOfTimes,
    validityDays,
    intervalBetweenTimes,
  } = value;

  const timingId = parseInt(req.params.timingId, 10);
  if (isNaN(timingId)) {
    return res.status(400).json({ error: "شناسه زمان‌بندی نامعتبر است" });
  }

  const userId = req?.user?.id;
  const advTiming = await AdvertisementTiming.findOne({
    where: { id: timingId },
    include: [{ model: Advertisement, as: "advertisement", where: { userId } }],
  });

  if (!advTiming) throw new NotFoundError("زمان‌بندی مورد نظر یافت نشد");

  const finalStartDate = new Date(startDate);
  let finalEndDate: Date | null = null;

  if (typeOfTime === 0) {
    finalEndDate = addDays(finalStartDate, numberOfDays);
  } else if (typeOfTime === 1) {
    const totalDuration =
      (validityDays + intervalBetweenTimes) * (numberOfTimes - 1) +
      validityDays;
    finalEndDate = addDays(finalStartDate, totalDuration);
  }

  if (!finalEndDate || isNaN(finalEndDate.getTime())) {
    return res.status(400).json({ error: "محاسبه تاریخ پایان نامعتبر است" });
  }

  await advTiming.update({
    typeOfTime,
    numberOfTimes: numberOfTimes ?? null,
    numberOfDays: numberOfDays ?? null,
    validityDays: validityDays ?? null,
    intervalBetweenTimes: intervalBetweenTimes ?? null,
    startDate: finalStartDate,
    endDate: finalEndDate,
  });

  return res.status(200).json({
    success: true,
    message: "زمان‌بندی آگهی با موفقیت ویرایش شد ",
    data: advTiming,
  });
};
