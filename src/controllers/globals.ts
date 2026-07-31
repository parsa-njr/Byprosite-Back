import { Request, Response } from "express";
import Category from "../models/global/category";
import Group from "../models/global/group";
import Item from "../models/global/item";
import Address from "../models/global/address";
import { Province, County, City } from "../models/global/location";
import {
  createAddressSchema,
  updateAddressSchema,
} from "../validations/address";
import {
  NotFoundError,
  UnprocessableEntityError,
} from "../errors/customErrors";
import { paginate } from "../utils/paginate";
import PropertyUnitOfMeasurement from "../models/property/propertyUnitOfMeasurement";
import UnitOfMeasurement from "../models/global/unitOfMeasurement";
import EnvironmentalProperty from "../models/property/environmental/environmentalProperty";
import { Op, QueryTypes } from "sequelize";
import sequelize from "../config/dataBase";

// Type mapping
const typeMapping: Record<string, number> = {
  Habitat: 1,
  HeadOffice: 2,
  Company: 3,
  SalesOffice: 4,
  Cellar: 5,
};

// Extend Request to include user
interface AuthenticatedRequest extends Request {
  user?: {
    id?: number;
    [key: string]: any;
  };
}

// GET all categories
export const getAllCategories = async (req: Request, res: Response) => {
  const categories = await paginate(req, Category, {
    order: [["createdAt", "DESC"]],
  });
  if (!categories) throw new NotFoundError("هیچ دسته بندی یافت نشد");
  res.status(200).json({ success: true, data: categories });
};

// Get groups by category id
export const getGroupsByCategory = async (req: Request, res: Response) => {
  const categoryId = Number(req.params.categoryId);
  const groups = await paginate(req, Group, {
    where: { categoryId },
    order: [["createdAt", "DESC"]],
  });
  if (!groups) throw new NotFoundError("هیچ گروهی پیدا نشد");
  res.status(200).json({ success: true, data: groups });
};

// Get items by category and group id
export const getItemsByCategoryAndGroup = async (
  req: Request,
  res: Response
) => {
  const categoryId = Number(req.params.categoryId);
  const groupId = Number(req.params.groupId);
  const items = await paginate(req, Item, {
    where: { categoryId, groupId },
    order: [["createdAt", "DESC"]],
  });
  if (!items) throw new NotFoundError("هیچ آیتمی پیدا نشد");
  res.status(200).json({ success: true, data: items });
};

// Get provinces
export const getProvinces = async (req: Request, res: Response) => {
  const provinces = await paginate(req, Province, {});
  if (!provinces) throw new NotFoundError("هیچ استانی یافت نشد");
  res.status(200).json({ success: true, data: provinces });
};

// Get cities by province id
export const getCitiesByProvince = async (req: Request, res: Response) => {
  const provinceId = Number(req.params.provinceId);
  if (isNaN(provinceId)) {
    throw new UnprocessableEntityError("شناسه استان نامعتبر است");
  }
  const cities = await paginate(req, City, { where: { provinceId } });
  if (!cities) throw new NotFoundError("هیچ شهری یافت نشد");
  res.status(200).json({ success: true, data: cities });
};

// Get Province ID by name
export const getProvinceIdByName = async (req: Request, res: Response) => {
  const { provinceName } = req.query;

  if (!provinceName) {
    throw new UnprocessableEntityError("نام استان الزامی است");
  }

  let provinceId: number | null = null;

  try {
    const cleanProvinceName = String(provinceName)
      .replace(/^استان\s*/i, "")
      .trim()
      .replace(/'/g, "''");

    const [results] = await sequelize.query(
      `SELECT TOP 1 [Id], [Title] FROM [Provinces] WHERE LOWER([Title]) LIKE LOWER(N'%${cleanProvinceName}%')`,
      {
        type: QueryTypes.SELECT,
      }
    ) as any[];

    if (results && results.Id) {
      provinceId = Number(results.Id);
    }

    res.status(200).json({
      success: true,
      data: {
        provinceId,
      },
    });
  } catch (error: any) {
    throw error;
  }
};

// Get County ID by name
export const getCountyIdByName = async (req: Request, res: Response) => {
  const { countyName, provinceId } = req.query;

  if (!countyName) {
    throw new UnprocessableEntityError("نام شهرستان الزامی است");
  }

  let countyId: number | null = null;

  try {
    const cleanCountyName = String(countyName)
      .replace(/^شهرستان\s*/i, "")
      .trim()
      .replace(/'/g, "''");

    let query = `SELECT TOP 1 [Id], [Title] FROM [Counties] WHERE LOWER([Title]) LIKE LOWER(N'%${cleanCountyName}%')`;
    
    if (provinceId) {
      const provinceIdNum = Number(provinceId);
      if (!isNaN(provinceIdNum)) {
        query += ` AND [ProvinceId] = ${provinceIdNum}`;
      }
    }

    const [results] = await sequelize.query(query, {
      type: QueryTypes.SELECT,
    }) as any[];

    if (results && results.Id) {
      countyId = Number(results.Id);
    }

    res.status(200).json({
      success: true,
      data: {
        countyId,
      },
    });
  } catch (error: any) {
    throw error;
  }
};

// Get City ID by name
export const getCityIdByName = async (req: Request, res: Response) => {
  const { cityName } = req.query;

  if (!cityName) {
    throw new UnprocessableEntityError("نام شهر الزامی است");
  }

  let cityId: number | null = null;

  try {
    const cleanCityName = String(cityName).trim().replace(/'/g, "''");

    const [results] = await sequelize.query(
      `SELECT TOP 1 [Id], [Title] FROM [Cities] WHERE LOWER([Title]) LIKE LOWER(N'%${cleanCityName}%')`,
      {
        type: QueryTypes.SELECT,
      }
    ) as any[];

    if (results && results.Id) {
      cityId = Number(results.Id);
    }

    res.status(200).json({
      success: true,
      data: {
        cityId,
      },
    });
  } catch (error: any) {
    throw error;
  }
};

// Get location IDs by names (province, county, city) - kept for backward compatibility
export const getLocationIdsByName = async (req: Request, res: Response) => {
  const { cityName } = req.query;

  if (!cityName) {
    throw new UnprocessableEntityError("نام شهر الزامی است");
  }

  let cityId: number | null = null;

  try {
    const cleanCityName = String(cityName).trim().replace(/'/g, "''");

    const [results] = await sequelize.query(
      `SELECT TOP 1 [Id], [Title] FROM [Cities] WHERE LOWER([Title]) LIKE LOWER(N'%${cleanCityName}%')`,
      {
        type: QueryTypes.SELECT,
      }
    ) as any[];

    if (results && results.Id) {
      cityId = Number(results.Id);
    }

    res.status(200).json({
      success: true,
      data: {
        cityId,
      },
    });
  } catch (error: any) {
    throw error;
  }
};

// Create address
export const createAddress = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  const { error, value } = createAddressSchema.validate(req.body);
  if (error) {
    const errorMessage = error.details.map((e: any) => e.message).join(", ");
    throw new UnprocessableEntityError(errorMessage);
  }

  const typeInt = typeMapping[value.type];
  if (!typeInt) throw new UnprocessableEntityError("نوع آدرس نامعتبر است");

  const address = await Address.create({
    ...value,
    type: typeInt,
    userId: req.user?.id ?? null,
  });

  res.status(201).json({ success: true, address });
};

// Edit address
export const editAddress = async (req: AuthenticatedRequest, res: Response) => {
  const addressId = parseInt(req.params.id, 10);

  const { error, value } = updateAddressSchema.validate(req.body);
  if (error) {
    const errorMessage = error.details.map((e: any) => e.message).join(", ");
    throw new UnprocessableEntityError(errorMessage);
  }

  const address = await Address.findOne({
    where: { id: addressId, userId: req.user?.id },
  });
  if (!address) throw new NotFoundError("آدرس یافت نشد");

  if (value.type) value.type = typeMapping[value.type];

  address.set(value);
  await address.save();

  res.status(200).json({ success: true, message: "آدرس با موفقیت ویرایش شد" });
};

// Get addresses
export const getAddresses = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  const addresses = await paginate(req, Address, {
    where: { userId: req.user?.id },
    order: [["createdAt", "DESC"]],
  });
  if (!addresses) throw new NotFoundError("آدرسی پیدا نشد");
  res.status(200).json({ success: true, data: addresses });
};

// Delete Address

export const deleteAddress = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  const addressId = parseInt(req.params.id, 10);

  const address = await Address.findOne({
    where: { id: addressId, userId: req.user?.id },
  });

  if (!address) throw new NotFoundError("چنین آدرسی یافت نشد");

  await address.destroy();
  res.status(201).json({
    success: true,
    message: "آدرس با موفقیت حذف شد ",
  });
};

// Get property units
export const getProprtyUnits = async (req: Request, res: Response) => {
  // get all PropertyUnitOfMeasurement
  const pumList = await PropertyUnitOfMeasurement.findAll({
    attributes: [
      "id",
      "unitOfMeasurementId",
      "chemicalPropertyId",
      "physicalPropertyId",
    ],
    raw: true, // plain objects
  });

  // get all UnitOfMeasurement in one query
  const unitList = await UnitOfMeasurement.findAll({
    attributes: ["id", "title"],
    raw: true,
  });

  // build a lookup map for fast access
  const unitMap = new Map(unitList.map((u) => [u.id, u.title]));

  // format result
  const formatted = pumList.map((item) => ({
    id: item.id,
    unitOfMeasurementId: item.unitOfMeasurementId,
    title: unitMap.get(item.unitOfMeasurementId) || null,
    chemicalPropertyId: item.chemicalPropertyId,
    physicalPropertyId: item.physicalPropertyId,
  }));

  res.json({ data: formatted, success: true });
};


// GET all environmental properies
export const getAllEnvironmentalProperies = async (req: Request, res: Response) => {
  const properties = await paginate(req, EnvironmentalProperty, {
    order: [["createdAt", "DESC"]],
  });
  if (!properties) throw new NotFoundError("هیچ مجوزی یافت نشد");
  res.status(200).json({ success: true, data: properties });
};

// GET all unitOfMeasurement
export const getAllUnitOfMeasurement = async (req: Request, res: Response) => {
  const unitList = await paginate(req, UnitOfMeasurement, {
    order: [["createdAt", "DESC"]],
  });
  if (!unitList) throw new NotFoundError("هیچ  موردی یافت نشد");
  res.status(200).json({ success: true, data: unitList });
};