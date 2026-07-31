// src/models/dataItem/environmentalProperty.ts
import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../../../config/dataBase";
import UnitOfMeasurement from "../../global/unitOfMeasurement";

interface EnvironmentalPropertyAttributes {
  id: number;
  title: string;
  description: string;
  isShow: boolean;
  // isRequired: boolean;
  unitOfMeasurementDefaultId: number;
  createdAt?: Date;
  updatedAt?: Date;
}

interface EnvironmentalPropertyCreationAttributes
  extends Optional<EnvironmentalPropertyAttributes, "id" | "createdAt" | "updatedAt"> {}

class EnvironmentalProperty
  extends Model<EnvironmentalPropertyAttributes, EnvironmentalPropertyCreationAttributes>
  implements EnvironmentalPropertyAttributes
{
  public id!: number;
  public title!: string;
  public description!: string;
  public isShow!: boolean;
  // public isRequired!: boolean;
  public unitOfMeasurementDefaultId!: number;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

EnvironmentalProperty.init(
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
      field: "IsShow",
    },
    // isRequired: {
    //   type: DataTypes.BOOLEAN,
    //   allowNull: false,
    //   field: "IsRequired",
    // },
    unitOfMeasurementDefaultId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      references: { model: UnitOfMeasurement, key: "id" },
      field: "UnitOfMeasurementDefaultId",
    },
  },
  {
    sequelize,
    tableName: "EnvironmentalProperties",
    timestamps: true,
    createdAt: "CreatedAt",
    updatedAt: "UpdatedAt",
  }
);

// Associations
EnvironmentalProperty.belongsTo(UnitOfMeasurement, {
  foreignKey: "unitOfMeasurementDefaultId",
  as: "unitOfMeasurement",
});

export default EnvironmentalProperty;
