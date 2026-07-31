import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../../../config/dataBase";
import PhysicalProperty from "./physicalProperty";
import UnitOfMeasurement from "../../global/unitOfMeasurement";
import Advertisement from "../../advertisement/advertisement";


// Define the attributes
interface PhysicalPropertyValueAttributes {
  id: number;
  physicalPropertyId: number;
  advertisementId?: number | null;
  unitOfMeasurementId: number;
  value: string;
  createdAt?: Date;
  updatedAt?: Date;
}

// Define optional attributes for creation
interface PhysicalPropertyValueCreationAttributes
  extends Optional<PhysicalPropertyValueAttributes, "id" | "createdAt" | "updatedAt"> {}

// Define the model class
class PhysicalPropertyValue
  extends Model<PhysicalPropertyValueAttributes, PhysicalPropertyValueCreationAttributes>
  implements PhysicalPropertyValueAttributes
{
  public id!: number;
  public physicalPropertyId!: number;
  public advertisementId!: number | null;
  public unitOfMeasurementId!: number;
  public value!: string;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  // Associations
  public PhysicalProperty?: PhysicalProperty;
  public Advertisement?: Advertisement | null;
  public UnitOfMeasurement?: UnitOfMeasurement;
}

// Initialize the model
PhysicalPropertyValue.init(
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
      field: "Id",
    },
    physicalPropertyId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      field: "PhysicalPropertyId",
    },
    advertisementId: {
      type: DataTypes.BIGINT,
      allowNull: true,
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
    tableName: "PhysicalPropertyValues",
    timestamps: true,
    createdAt: "CreatedAt",
    updatedAt: "UpdatedAt",
  }
);

// Define associations (optional, if you have Sequelize models for these)
// PhysicalPropertyValue.belongsTo(PhysicalProperty, { foreignKey: "physicalPropertyId" });
// PhysicalPropertyValue.belongsTo(Advertisement, { foreignKey: "advertisementId" });
// PhysicalPropertyValue.belongsTo(UnitOfMeasurement, { foreignKey: "unitOfMeasurementId" });

export default PhysicalPropertyValue;
