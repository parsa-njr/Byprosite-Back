import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../../../config/dataBase";
import UnitOfMeasurement from "../../global/unitOfMeasurement";

// Define attributes
interface PhysicalPropertyAttributes {
  id: number;
  title: string;
  description: string;
  isShow: boolean;
  // isRequired: boolean;
  unitOfMeasurementDefaultId?: number | null;
  createdAt?: Date;
  updatedAt?: Date;
}

// Optional attributes for creation
interface PhysicalPropertyCreationAttributes
  extends Optional<PhysicalPropertyAttributes, "id" | "createdAt" | "updatedAt"> {}

// Define the model class
class PhysicalProperty
  extends Model<PhysicalPropertyAttributes, PhysicalPropertyCreationAttributes>
  implements PhysicalPropertyAttributes
{
  public id!: number;
  public title!: string;
  public description!: string;
  public isShow!: boolean;
  // public isRequired!: boolean;
  public unitOfMeasurementDefaultId!: number | null;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  // Association
  public UnitOfMeasurement?: UnitOfMeasurement | null;
}

// Initialize the model
PhysicalProperty.init(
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
    isShow: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
      field: "IsShow",
    },
    // isRequired: {
    //   type: DataTypes.BOOLEAN,
    //   allowNull: false,
    //   defaultValue: false,
    //   field: "IsRequired",
    // },
    unitOfMeasurementDefaultId: {
      type: DataTypes.BIGINT,
      allowNull: true,
      field: "UnitOfMeasurementDefaultId",
    },
  },
  {
    sequelize,
    tableName: "PhysicalProperties",
    timestamps: true,
    createdAt: "CreatedAt",
    updatedAt: "UpdatedAt",
  }
);

// Define association (optional)
// PhysicalProperty.belongsTo(UnitOfMeasurement, {
//   foreignKey: "unitOfMeasurementDefaultId",
// });

export default PhysicalProperty;
