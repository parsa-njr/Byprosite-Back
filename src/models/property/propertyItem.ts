// src/models/dataItem/propertyItem.ts
import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../../config/dataBase";

import Item from "../global/item";
import PhysicalProperty from "./physical/physicalProperty";
import ChemicalProperty from "./chemical/chemicalProperty";
import EnvironmentalProperty from "./environmental/environmentalProperty";

 export interface PropertyItemAttributes {
  id: number;
  physicalPropertyId?: number | null;
  chemicalPropertyId?: number | null;
  environmentalPropertyId?: number | null;
  itemId: number;
  createdAt?: Date;
  updatedAt?: Date;

  isRequired?: boolean;
}

interface PropertyItemCreationAttributes
  extends Optional<PropertyItemAttributes, "id" | "createdAt" | "updatedAt"> {}

class PropertyItem
  extends Model<PropertyItemAttributes, PropertyItemCreationAttributes>
  implements PropertyItemAttributes
{
  public id!: number;
  public physicalPropertyId!: number | null;
  public chemicalPropertyId!: number | null;
  public environmentalPropertyId!: number | null;
  public itemId!: number;
  public isRequired?: boolean;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

PropertyItem.init(
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
      field: "Id",
    },
    physicalPropertyId: {
      type: DataTypes.BIGINT,
      allowNull: true,
      references: { model: PhysicalProperty, key: "id" },
      field: "PhysicalPropertyId",
    },
    chemicalPropertyId: {
      type: DataTypes.BIGINT,
      allowNull: true,
      references: { model: ChemicalProperty, key: "id" },
      field: "ChemicalPropertyId",
    },
    environmentalPropertyId: {
      type: DataTypes.BIGINT,
      allowNull: true,
      references: { model: EnvironmentalProperty, key: "id" },
      field: "EnvironmentalPropertyId",
    },
    itemId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      references: { model: Item, key: "id" },
      field: "ItemId",
    },
      isRequired: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
      field: "IsRequired",
    },
  },
  {
    sequelize,
    tableName: "PropertyItems",
    timestamps: true,
    createdAt: "CreatedAt",
    updatedAt: "UpdatedAt",
  }
);

// Associations
// PropertyItem.belongsTo(Item, { foreignKey: "itemId", as: "item" });
// PropertyItem.belongsTo(PhysicalProperty, {
//   foreignKey: "physicalPropertyId",
//   as: "physicalProperty",
// });
// PropertyItem.belongsTo(ChemicalProperty, {
//   foreignKey: "chemicalPropertyId",
//   as: "chemicalProperty",
// });
// PropertyItem.belongsTo(EnvironmentalProperty, {
//   foreignKey: "environmentalPropertyId",
//   as: "environmentalProperty",
// });

export default PropertyItem;
