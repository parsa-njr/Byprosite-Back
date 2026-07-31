import { Op } from "sequelize";
import UnitOfMeasurement from "../models/global/unitOfMeasurement";
import Item from "../models/global/item";
import PropertyItem from "../models/property/propertyItem";
import PhysicalProperty from "../models/property/physical/physicalProperty";
import ChemicalProperty from "../models/property/chemical/chemicalProperty";
import PhysicalPropertyValue from "../models/property/physical/physicalPropertyValue";
import ChemicalPropertyValue from "../models/property/chemical/chemicalPropertyValue";

export async function getItemPropertiesData(
  itemId: number,
  advertisementId: number
) {
  // 1) Load property items for this item
  const propertyItems = await PropertyItem.findAll({ where: { itemId } });
  if (!propertyItems || !propertyItems.length)
    throw new Error("چنین آیتمی یافت نشد");

  // 2) Extract property IDs
  const physicalIds = propertyItems
    .map((pi) => pi.physicalPropertyId)
    .filter((id): id is number => !!id);

  const chemicalIds = propertyItems
    .map((pi) => pi.chemicalPropertyId)
    .filter((id): id is number => !!id);

  // 3) Load property definitions
  const [physicalProps, chemicalProps] = await Promise.all([
    physicalIds.length
      ? PhysicalProperty.findAll({ where: { id: { [Op.in]: physicalIds } } })
      : [],
    chemicalIds.length
      ? ChemicalProperty.findAll({ where: { id: { [Op.in]: chemicalIds } } })
      : [],
  ]);

  // 4) Load property values for this advertisement
  const [physicalValues, chemicalValues] = await Promise.all([
    physicalIds.length
      ? PhysicalPropertyValue.findAll({
          where: {
            advertisementId,
            physicalPropertyId: { [Op.in]: physicalIds },
          },
        })
      : [],
    chemicalIds.length
      ? ChemicalPropertyValue.findAll({
          where: {
            advertisementId,
            chemicalPropertyId: { [Op.in]: chemicalIds },
          },
        })
      : [],
  ]);

  // 5) Load units
  const unitIds = [
    ...physicalProps.map((p) => p.unitOfMeasurementDefaultId),
    ...chemicalProps.map((p) => p.unitOfMeasurementDefaultId),
    ...physicalValues.map((v) => v.unitOfMeasurementId),
    ...chemicalValues.map((v) => v.unitOfMeasurementId),
  ].filter((id): id is number => !!id);

  const units = await UnitOfMeasurement.findAll({
    where: { id: { [Op.in]: unitIds } },
  });

  const unitMap = Object.fromEntries(units.map((u) => [u.id, u]));

  // Create helper maps for propertyItems -> isRequired
  const physicalRequiredMap = Object.fromEntries(
    propertyItems
      .filter((pi) => pi.physicalPropertyId)
      .map((pi) => [pi.physicalPropertyId!, pi.isRequired])
  );

  const chemicalRequiredMap = Object.fromEntries(
    propertyItems
      .filter((pi) => pi.chemicalPropertyId)
      .map((pi) => [pi.chemicalPropertyId!, pi.isRequired])
  );

  // 6) Build structured response (same format)
  return {
    physical: physicalProps.map((p) => {
      const val = physicalValues.find((v) => v.physicalPropertyId === p.id);
      const unitId = val?.unitOfMeasurementId ?? p.unitOfMeasurementDefaultId;
      return {
        id: p.id,
        title: p.title,
        value: val?.value ?? "",
        isRequired: physicalRequiredMap[p.id] ?? false,
        unit: unitId && unitMap[unitId] ? unitMap[unitId].id : null,
      };
    }),
    chemical: chemicalProps.map((p) => {
      const val = chemicalValues.find((v) => v.chemicalPropertyId === p.id);
      const unitId = val?.unitOfMeasurementId ?? p.unitOfMeasurementDefaultId;
      return {
        id: p.id,
        title: p.title,
        value: val?.value ?? "",
        isRequired: chemicalRequiredMap[p.id] ?? false,
        unit: unitId && unitMap[unitId] ? unitMap[unitId].id : null,
      };
    }),
  };
}
