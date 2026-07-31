// src/models/dataItem/environmentalPropertyValue.ts
import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../../../config/dataBase";
import Advertisement from "../../advertisement/advertisement";
import UnitOfMeasurement from "../../global/unitOfMeasurement";
import EnvironmentalProperty from "./environmentalProperty";


interface EnvironmentalPropertyValueAttributes {
  id: number;
  environmentalPropertyId: number;
  advertisementId: number;
  unitOfMeasurementId: number;
  value: string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface EnvironmentalPropertyValueCreationAttributes
  extends Optional<
    EnvironmentalPropertyValueAttributes,
    "id" | "createdAt" | "updatedAt"
  > {}

class EnvironmentalPropertyValue
  extends Model<
    EnvironmentalPropertyValueAttributes,
    EnvironmentalPropertyValueCreationAttributes
  >
  implements EnvironmentalPropertyValueAttributes
{
  public id!: number;
  public environmentalPropertyId!: number;
  public advertisementId!: number;
  public unitOfMeasurementId!: number;
  public value!: string;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

EnvironmentalPropertyValue.init(
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
      field: "Id",
    },
    environmentalPropertyId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      references: { model: EnvironmentalProperty, key: "id" },
      field: "EnvironmentalPropertyId",
    },
    advertisementId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      references: { model: Advertisement, key: "id" },
      field: "AdvertisementId",
    },
    unitOfMeasurementId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      references: { model: UnitOfMeasurement, key: "id" },
      field: "UnitOfMeasurementId",
    },
    value: {
      type: DataTypes.STRING,
      allowNull: false,
      field: "Value",
    },
  },
  {
    sequelize,
    tableName: "EnvironmentalPropertyValues",
    timestamps: true,
    createdAt: "CreatedAt",
    updatedAt: "UpdatedAt",
  }
);

// Associations
EnvironmentalPropertyValue.belongsTo(EnvironmentalProperty, {
  foreignKey: "environmentalPropertyId",
  as: "environmentalProperty",
});
EnvironmentalPropertyValue.belongsTo(Advertisement, {
  foreignKey: "advertisementId",
  as: "advertisement",
});
EnvironmentalPropertyValue.belongsTo(UnitOfMeasurement, {
  foreignKey: "unitOfMeasurementId",
  as: "unitOfMeasurement",
});

export default EnvironmentalPropertyValue;
