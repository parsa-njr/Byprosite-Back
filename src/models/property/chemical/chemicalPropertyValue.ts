import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../../../config/dataBase";
import ChemicalProperty from "./chemicalProperty";
import Advertisement from "../../advertisement/advertisement";
import UnitOfMeasurement from "../../global/unitOfMeasurement";

// Define attributes
interface ChemicalPropertyValueAttributes {
  id: number;
  chemicalPropertyId: number;
  advertisementId: number;
  unitOfMeasurementId: number;
  value: string;
  createdAt?: Date;
  updatedAt?: Date;
}

// Optional attributes for creation
interface ChemicalPropertyValueCreationAttributes
  extends Optional<ChemicalPropertyValueAttributes, "id" | "createdAt" | "updatedAt"> {}

// Define the model class
class ChemicalPropertyValue
  extends Model<ChemicalPropertyValueAttributes, ChemicalPropertyValueCreationAttributes>
  implements ChemicalPropertyValueAttributes
{
  public id!: number;
  public chemicalPropertyId!: number;
  public advertisementId!: number;
  public unitOfMeasurementId!: number;
  public value!: string;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  // Associations
  public ChemicalProperty?: ChemicalProperty;
  public Advertisement?: Advertisement;
  public UnitOfMeasurement?: UnitOfMeasurement;
}

// Initialize the model
ChemicalPropertyValue.init(
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
      field: "Id",
    },
    chemicalPropertyId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      field: "ChemicalPropertyId",
    },
    advertisementId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      field: "AdvertisementId",
    },
    unitOfMeasurementId: {
      type: DataTypes.BIGINT,
      allowNull: false,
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
    tableName: "ChemicalPropertyValue",
    timestamps: true,
    createdAt: "CreatedAt",
    updatedAt: "UpdatedAt",
  }
);

// Define associations
// ChemicalPropertyValue.belongsTo(ChemicalProperty, { foreignKey: "chemicalPropertyId" });
// ChemicalPropertyValue.belongsTo(Advertisement, { foreignKey: "advertisementId" });
// ChemicalPropertyValue.belongsTo(UnitOfMeasurement, { foreignKey: "unitOfMeasurementId" });

export default ChemicalPropertyValue;
