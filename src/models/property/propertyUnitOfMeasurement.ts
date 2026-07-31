import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../../config/dataBase";

// Define attributes
interface PropertyUnitOfMeasurementAttributes {
  id: number;
  unitOfMeasurementId: number;
  physicalPropertyId?: number | null;
  chemicalPropertyId?: number | null;
  environmentalPropertyId?: number | null;
  createdAt?: Date;
  updatedAt?: Date;
}

// Optional attributes for creation
interface PropertyUnitOfMeasurementCreationAttributes
  extends Optional<
    PropertyUnitOfMeasurementAttributes,
    "id" | "createdAt" | "updatedAt"
  > {}

// Define the model class
class PropertyUnitOfMeasurement
  extends Model<
    PropertyUnitOfMeasurementAttributes,
    PropertyUnitOfMeasurementCreationAttributes
  >
  implements PropertyUnitOfMeasurementAttributes
{
  public id!: number;
  public unitOfMeasurementId!: number;
  public physicalPropertyId?: number | null;
  public chemicalPropertyId?: number | null;
  public environmentalPropertyId?: number | null;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

// Initialize the model
PropertyUnitOfMeasurement.init(
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
      field: "Id",
    },
    unitOfMeasurementId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      field: "UnitOfMeasurementId",
    },
    physicalPropertyId: {
      type: DataTypes.BIGINT,
      allowNull: true,
      field: "PhysicalPropertyId",
    },
    chemicalPropertyId: {
      type: DataTypes.BIGINT,
      allowNull: true,
      field: "ChemicalPropertyId",
    },
    environmentalPropertyId: {
      type: DataTypes.BIGINT,
      allowNull: true,
      field: "EnvironmentalPropertyId",
    },
  },
  {
    sequelize,
    tableName: "PropertyUnitOfMeasurements",
    timestamps: true,
    createdAt: "CreatedAt",
    updatedAt: "UpdatedAt",
  }
);

export default PropertyUnitOfMeasurement;
