import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../../config/dataBase";

// Define attributes
interface UnitOfMeasurementAttributes {
  id: number;
  title: string;
  description: string;
  createdAt?: Date;
  updatedAt?: Date;
}

// Optional attributes for creation
interface UnitOfMeasurementCreationAttributes
  extends Optional<
    UnitOfMeasurementAttributes,
    "id" | "createdAt" | "updatedAt"
  > {}

// Define the model class
class UnitOfMeasurement
  extends Model<
    UnitOfMeasurementAttributes,
    UnitOfMeasurementCreationAttributes
  >
  implements UnitOfMeasurementAttributes
{
  public id!: number;
  public title!: string;
  public description!: string;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

// Initialize the model
UnitOfMeasurement.init(
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
      field: "Id",
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
      field: "Title",
    },
    description: {
      type: DataTypes.STRING,
      allowNull: false,
      field: "Description",
    },
  },
  {
    sequelize,
    tableName: "UnitOfMeasurements",
    timestamps: true,
    createdAt: "CreatedAt",
    updatedAt: "UpdatedAt",
  }
);

export default UnitOfMeasurement;
