// validations/advertisement.ts
import Joi from "joi";
import { timingSchema } from "./timing";
/**
 * Validation schema for updating advertisements.
 * Includes nested `timing` validation for AdvertisementTiming.
 */

export const updateAdvertisementSchema = Joi.object({
  categoryId: Joi.number()
    .integer()
    .optional()
    .messages({ "number.base": "فیلد دسته‌بندی باید عدد باشد" }),

  version: Joi.number()
    .integer()
    .optional()
    .messages({ "number.base": "فیلد ورژن باید عدد باشد" }),

  groupId: Joi.number()
    .integer()
    .optional()
    .messages({ "number.base": "فیلد گروه باید عدد باشد" }),

  itemId: Joi.number()
    .integer()
    .optional()
    .messages({ "number.base": "فیلد آیتم باید عدد باشد" }),

  productDesc: Joi.string()
    .optional()
    .messages({ "string.base": "توضیحات محصول باید متن باشد" }),
  environmentalProperties: Joi.string()
    .optional()
    .messages({ "string.base": "فرمت مجوز ها باید متن باشد" }),
  deliveryLocations: Joi.string()
    .optional()
    .messages({ "string.base":  "فرمت ادرس ها باید متن باشد"  }),
  responseAddress: Joi.string()
    .optional()
    .messages({ "string.base":  "فرمت ادرس ها باید متن باشد" }),

  status: Joi.number()
    .integer()
    .optional()
    .messages({ "number.base": "وضعیت باید عدد باشد" }),

  buySell: Joi.string().valid("buy", "sell").optional().messages({
    "any.only": "مقدار خرید/فروش باید یکی از 'buy' یا 'sell' باشد",
    "string.base": "فیلد خرید/فروش باید متن باشد",
  }),

  title: Joi.string()
    .optional()
    .messages({ "string.base": "عنوان باید متن باشد" }),

  description: Joi.string()
    .optional()
    .messages({ "string.base": "توضیحات باید متن باشد" }),

  min: Joi.number()
    .optional()
    .messages({ "number.base": "حداقل مقدار باید عدد باشد" }),

  max: Joi.number()
    .optional()
    .messages({ "number.base": "حداکثر مقدار باید عدد باشد" }),

  allowedQuantityForOrder: Joi.number()
    .optional()
    .messages({ "number.base": " مقدار باید عدد باشد" }),

  advertismentAmount: Joi.number()
    .optional()
    .messages({ "number.base": " مقدار باید عدد باشد" }),
  unitOfMeasurementId: Joi.number()
    .optional()
    .messages({ "number.base": " مقدار باید عدد باشد" }),
  finalPrice: Joi.number()
    .optional()
    .messages({ "number.base": " مقدار باید عدد باشد" }),
  netWeight: Joi.number()
    .optional()
    .messages({ "number.base": " مقدار باید عدد باشد" }),
  grossWeight: Joi.number()
    .optional()
    .messages({ "number.base": " مقدار باید عدد باشد" }),
  pricingRateAtTimeOfRegistration: Joi.number()
    .optional()
    .messages({ "number.base": " مقدار باید عدد باشد" }),

  unitId: Joi.string()
    .optional()
    .messages({ "string.base": "واحد محصول باید متن باشد" }),

  // اصلاح شده: unitPriceType مقادیر 0,1,2 را قبول کند (مطابق enum)
  unitPriceType: Joi.number().valid(0, 1, 2).optional().messages({
    "any.only": "نوع قیمت واحد باید یکی از مقادیر 0, 1, 2 باشد",
    "number.base": "نوع قیمت واحد باید عدد باشد",
  }),

  priceOfUnit: Joi.number()
    .optional()
    .messages({ "number.base": "قیمت واحد باید عدد باشد" }),

  currencyUnit: Joi.number().valid(0, 1, 2, 3).optional().messages({
    "any.only": "واحد ارزی باید یکی از مقادیر 0, 1, 2, 3 باشد",
    "number.base": "واحد ارزی باید عدد باشد",
  }),

  answeringPhone: Joi.string().optional(),
  writtenResponse: Joi.boolean().optional(),
  responseAddressId: Joi.number().integer().optional(),
  specialForm: Joi.boolean().optional(),
  specialFormId: Joi.number().integer().optional(),
  sendUnitPrice: Joi.boolean().optional(),
  placeOfDeliveryId: Joi.number().integer().allow(null).optional(),
  visiting: Joi.boolean().optional(),
  visitingStartTime: Joi.string().allow(null, "").optional(),
  visitingEndTime: Joi.string().allow(null, "").optional(),

  sample: Joi.boolean().optional(),
  sampleAmount: Joi.number().optional(),
  samplePrice: Joi.number().optional(),

  chat: Joi.boolean().optional(),
  priceInquiry: Joi.boolean().optional(),
  testingWithoutSampling: Joi.boolean().optional(),
  testingWithSampling: Joi.boolean().optional(),
  loadingOrigin: Joi.boolean().optional(),
  transportationOriginDestination: Joi.boolean().optional(),
  unloadingDestination: Joi.boolean().optional(),
  inspectionCertificates: Joi.boolean().optional(),
  warehouseStorage: Joi.boolean().optional(),

  // اضافه شدن فیلد timing به اسکیمای آپدیت
  timing: timingSchema.optional(),
});
