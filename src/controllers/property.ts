import { Request, Response } from "express";
import UnitOfMeasurement from "../models/global/unitOfMeasurement";
import Item from "../models/global/item";
import PropertyItem from "../models/property/propertyItem";
import PhysicalProperty from "../models/property/physical/physicalProperty";
import ChemicalProperty from "../models/property/chemical/chemicalProperty";
import PhysicalPropertyValue from "../models/property/physical/physicalPropertyValue";
import ChemicalPropertyValue from "../models/property/chemical/chemicalPropertyValue";
import { Op } from "sequelize";
import { NotFoundError } from "../errors/customErrors";
import PropertyUnitOfMeasurement from "../models/property/propertyUnitOfMeasurement";
import { getItemPropertiesData } from "../helpers/propertyHelper";

// ----------------- GET PPROPERTIES -----------------

export const getItemProperties = async (req: Request, res: Response) => {
  const { itemId, advertisementId } = req.params;

  if (!itemId || !advertisementId) {
    throw new NotFoundError("شناسه مورد یا آگهی یافت نشد");
  }

  const data = await getItemPropertiesData(
    Number(itemId),
    Number(advertisementId)
  );

  res.json({
    success: true,
    data,
  });
};

// ----------------- UPDATE -----------------


export const updateItemProperties = async (req: Request, res: Response) => {
  const { advertisementId } = req.params;
  const { physical = [], chemical = [] } = req.body;

    // --- PHYSICAL PROPERTIES ---
    const physicalIds = physical.map((p: any) => p.physicalPropertyId);

    // Remove ones not included in the body
    await PhysicalPropertyValue.destroy({
      where: {
        advertisementId: Number(advertisementId),
        ...(physicalIds.length > 0 && {
          physicalPropertyId: { [Op.notIn]: physicalIds },
        }),
      },
    });

    // Upsert current ones
    const physicalResults = await Promise.all(
      physical.map(async (p: any) => {
        const [record] = await PhysicalPropertyValue.findOrCreate({
          where: {
            advertisementId: Number(advertisementId),
            physicalPropertyId: p.physicalPropertyId,
          },
          // @ts-ignore
          defaults: {
            unitOfMeasurementId: p.unitOfMeasurementId,
            value: p.value,
          },
        });

        if (!record.isNewRecord) {
          await record.update({
            unitOfMeasurementId: p.unitOfMeasurementId,
            value: p.value,
          });
        }

        return record;
      })
    );

    // --- CHEMICAL PROPERTIES ---
    const chemicalIds = chemical.map((c: any) => c.chemicalPropertyId);

    await ChemicalPropertyValue.destroy({
      where: {
        advertisementId: Number(advertisementId),
        ...(chemicalIds.length > 0 && {
          chemicalPropertyId: { [Op.notIn]: chemicalIds },
        }),
      },
    });

    const chemicalResults = await Promise.all(
      chemical.map(async (c: any) => {
        const [record] = await ChemicalPropertyValue.findOrCreate({
          where: {
            advertisementId: Number(advertisementId),
            chemicalPropertyId: c.chemicalPropertyId,
          },
          // @ts-ignore
          defaults: {
            unitOfMeasurementId: c.unitOfMeasurementId,
            value: c.value,
          },
        });

        if (!record.isNewRecord) {
          await record.update({
            unitOfMeasurementId: c.unitOfMeasurementId,
            value: c.value,
          });
        }

        return record;
      })
    );

    res.status(200).json({
      success: true,
      physical: physicalResults,
      chemical: chemicalResults,
    });
 
};


