import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../../../config/dataBase";
import UnitOfMeasurement from "../../global/unitOfMeasurement";

// Define attributes
interface ChemicalPropertyAttributes {
  id: number;
  title: string;
  description: string;
  isShow: boolean;
  // isRequired: boolean;
  unitOfMeasurementDefaultId: number;
  createdAt?: Date;
  updatedAt?: Date;
}

// Optional attributes for creation
interface ChemicalPropertyCreationAttributes
  extends Optional<ChemicalPropertyAttributes, "id" | "createdAt" | "updatedAt"> {}

// Define the model class
class ChemicalProperty
  extends Model<ChemicalPropertyAttributes, ChemicalPropertyCreationAttributes>
  implements ChemicalPropertyAttributes
{
  public id!: number;
  public title!: string;
  public description!: string;
  public isShow!: boolean;
  // public isRequired!: boolean;
  public unitOfMeasurementDefaultId!: number;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  // Association
  public UnitOfMeasurement?: UnitOfMeasurement;
}

// Initialize the model
ChemicalProperty.init(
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
      allowNull: false,
      field: "UnitOfMeasurementDefaultId",
    },
  },
  {
    sequelize,
    tableName: "ChemicalProperties",
    timestamps: true,
    createdAt: "CreatedAt",
    updatedAt: "UpdatedAt",
  }
);

// Define association
// ChemicalProperty.belongsTo(UnitOfMeasurement, {
//   foreignKey: "unitOfMeasurementDefaultId",
// });

export default ChemicalProperty;
