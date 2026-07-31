import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../../config/dataBase";

interface CategoryAttributes {
  id: number;
  title: string;
  description: string;
  advertisementCount: number;
  icon?: string | null;
  image?: string | null;
  level?: number | null;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

interface CategoryCreationAttributes
  extends Optional<CategoryAttributes, "id" | "createdAt" | "updatedAt"> {}

class Category
  extends Model<CategoryAttributes, CategoryCreationAttributes>
  implements CategoryAttributes
{
  public id!: number;
  public title!: string;
  public description!: string;
  public advertisementCount!: number;
  public icon!: string | null;
  public image!: string | null;
  public level!: number | null;
  public isActive!: boolean;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Category.init(
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
      field: "Id",
    },
    title: { type: DataTypes.STRING, allowNull: false, field: "Title" },
    description: {
      type: DataTypes.STRING,
      allowNull: false,
      field: "Description",
    },
    advertisementCount: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
      field: "AdvertisementCount",
    },
    icon: { type: DataTypes.STRING, allowNull: true, field: "Icon" },
    image: { type: DataTypes.STRING, allowNull: true, field: "Image" },
    level: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 0,
      field: "Level",
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
      field: "IsActive",
    },
  },
  {
    sequelize,
    tableName: "Categories",
    timestamps: true,
    createdAt: "CreatedAt",
    updatedAt: "UpdatedAt",
  }
);

export default Category;
