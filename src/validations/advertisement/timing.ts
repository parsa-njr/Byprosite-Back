import Joi from "joi";

export const timingSchema = Joi.object({
  typeOfTime: Joi.number().valid(0, 1).required().messages({
    "any.only": "نوع زمان‌بندی باید 0 (تک‌مرحله‌ای) یا 1 (چندمرحله‌ای) باشد",
    "any.required": "نوع زمان‌بندی الزامی است",
  }),

  startDate: Joi.date().iso().required().messages({
    "date.base": "تاریخ انتشار نامعتبر است",
    "any.required": "تاریخ انتشار آگهی الزامی است",
  }),

  // فقط برای آگهی تک‌مرحله‌ای
  numberOfDays: Joi.number()
    .integer()
    .positive()
    .when("typeOfTime", {
      is: 0,
      then: Joi.required(),
      otherwise: Joi.forbidden(),
    })
    .messages({
      "any.required": "تعداد روزهای پخش آگهی الزامی است (تک‌مرحله‌ای)",
      "number.base": "تعداد روزها باید عدد باشد",
    }),

  // فقط برای آگهی چندمرحله‌ای
  numberOfTimes: Joi.number()
    .integer()
    .positive()
    .when("typeOfTime", {
      is: 1,
      then: Joi.required(),
      otherwise: Joi.forbidden(),
    }),
  validityDays: Joi.number()
    .integer()
    .positive()
    .when("typeOfTime", {
      is: 1,
      then: Joi.required(),
      otherwise: Joi.forbidden(),
    }),
  intervalBetweenTimes: Joi.number()
    .integer()
    .positive()
    .when("typeOfTime", {
      is: 1,
      then: Joi.required(),
      otherwise: Joi.forbidden(),
    }),
});
