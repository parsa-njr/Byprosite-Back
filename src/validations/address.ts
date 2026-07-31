import Joi from "joi";

export const createAddressSchema = Joi.object({
  addressValue: Joi.string().required().messages({
    "string.base": "آدرس باید رشته باشد",
    "string.empty": "آدرس نمی‌تواند خالی باشد",
    "any.required": "آدرس الزامی است",
  }),
  addressDescription: Joi.string().allow(null, "").optional(),
  type: Joi.string()
    .valid("Habitat", "HeadOffice", "Company", "SalesOffice", "Cellar")
    .required()
    .messages({
      "any.only": "نوع آدرس باید یکی از مقادیر Habitat, HeadOffice, Company, SalesOffice, Cellar باشد",
      "any.required": "نوع آدرس الزامی است",
    }),
  lat: Joi.number().allow(null).optional(),
  lng: Joi.number().allow(null).optional(),
  userId: Joi.number().integer().allow(null).optional(),
  isDefault: Joi.boolean().optional(),
  provinceId: Joi.number().integer().allow(null).optional(),
  countyId: Joi.number().integer().allow(null).optional(),
  cityId: Joi.number().integer().allow(null).optional(),
});

export const updateAddressSchema = Joi.object({
  addressValue: Joi.string().max(255).optional(),
  addressDescription: Joi.string().max(500).allow(null, "").optional(),
  type: Joi.string()
    .valid("Habitat", "HeadOffice", "Company", "SalesOffice", "Cellar")
    .required()
    .messages({
      "any.only": "نوع آدرس باید یکی از مقادیر Habitat, HeadOffice, Company, SalesOffice, Cellar باشد",
      "any.required": "نوع آدرس الزامی است",
    }),
  lat: Joi.number().optional().allow(null),
  lng: Joi.number().optional().allow(null),
  isDefault: Joi.boolean().optional(),
  provinceId: Joi.number().optional().allow(null),
  countyId: Joi.number().optional().allow(null),
  cityId: Joi.number().optional().allow(null),
});
