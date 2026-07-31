// src/models/dataItem/group.ts
import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../../config/dataBase";
import Category from "./category";

interface GroupAttributes {
  id: number;
  title: string;
  description: string;
  advertisementCount: number;
  icon?: string | null;
  image?: string | null;
  level?: number | null;
  isActive: boolean;
  categoryId: number;
  createdAt?: Date;
  updatedAt?: Date;
}

interface GroupCreationAttributes
  extends Optional<GroupAttributes, "id" | "createdAt" | "updatedAt"> {}

class Group
  extends Model<GroupAttributes, GroupCreationAttributes>
  implements GroupAttributes
{
  public id!: number;
  public title!: string;
  public description!: string;
  public advertisementCount!: number;
  public icon!: string | null;
  public image!: string | null;
  public level!: number | null;
  public isActive!: boolean;
  public categoryId!: number;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Group.init(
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
    advertisementCount: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
      field: "AdvertisementCount",
    },
    icon: {
      type: DataTypes.STRING,
      allowNull: true,
      field: "Icon",
    },
    image: {
      type: DataTypes.STRING,
      allowNull: true,
      field: "Image",
    },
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
    categoryId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      references: {
        model: Category,
        key: "id",
      },
      field: "CategoryId",
    },
  },
  {
    sequelize,
    tableName: "Groups",
    timestamps: true,
    createdAt: "CreatedAt",
    updatedAt: "UpdatedAt",
  }
);

// Associations
Group.belongsTo(Category, { foreignKey: "categoryId", as: "category" });
Category.hasMany(Group, { foreignKey: "categoryId", as: "groups" });

export default Group;
