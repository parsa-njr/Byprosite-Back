import { Router } from "express";
import * as global from "../controllers/globals";
import { authMiddleware } from "../middlewares/authMiddleware";
import {tryCatch} from"../utils/tryCatch";

const router = Router();

// /api/categories
router.get("/category",tryCatch(global.getAllCategories));
router.get("/group/:categoryId", tryCatch(global.getGroupsByCategory));
router.get("/item/:categoryId/:groupId", tryCatch(global.getItemsByCategoryAndGroup));

//  /api/locations
router.get("/location", tryCatch(global.getProvinces));
router.get("/location/province/id", tryCatch(global.getProvinceIdByName));
router.get("/location/county/id", tryCatch(global.getCountyIdByName));
router.get("/location/city/id", tryCatch(global.getCityIdByName));
router.get("/location/ids", tryCatch(global.getLocationIdsByName)); // backward compatibility
router.get("/location/:provinceId", tryCatch(global.getCitiesByProvince));

// /api/addresses
router.post("/address", authMiddleware(), tryCatch(global.createAddress));
router.get("/address", authMiddleware(), tryCatch(global.getAddresses));
router.put("/address/:id",authMiddleware(), tryCatch(global.editAddress));
router.delete("/address/:id",authMiddleware(), tryCatch(global.deleteAddress));

// /api/propertyUnits
router.get("/propertyUnits", tryCatch(global.getProprtyUnits));

// /api environmentalProperies
router.get("/environmentalProperies", tryCatch(global.getAllEnvironmentalProperies));

// /api unitOfMeasurement
router.get("/unitOfMeasurement", tryCatch(global.getAllUnitOfMeasurement));



export default router;
