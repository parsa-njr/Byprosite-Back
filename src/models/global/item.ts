// src/models/dataItem/item.ts
import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../../config/dataBase";
import Category from "./category";
import Group from "./group";
import UnitOfMeasurement from "./unitOfMeasurement";
import PropertyItem, { PropertyItemAttributes } from "../property/propertyItem";

interface ItemAttributes {
  id: number;
  title: string;
  description?: string | null;
  advertisementCount?: number | null;
  icon?: string | null;
  image?: string | null;
  priority?: number | null;
  isActive: boolean;
  minimumAdvertisementAmount?: number | null;
  categoryId: number;
  groupId: number;
  unitOfMeasurementDefaultId?: number | null;
  createdAt?: Date;
  updatedAt?: Date;
  // propertyItems?: PropertyItemAttributes[];
  // propertyItems?: Array<number>;
}

interface ItemCreationAttributes
  extends Optional<ItemAttributes, "id" | "createdAt" | "updatedAt"> {}

class Item
  extends Model<ItemAttributes, ItemCreationAttributes>
  implements ItemAttributes
{
  public id!: number;
  public title!: string;
  public description!: string | null;
  public advertisementCount!: number | null;
  public icon!: string | null;
  public image!: string | null;
  public priority!: number | null;
  public isActive!: boolean;
  public minimumAdvertisementAmount!: number | null;
  public categoryId!: number;
  public groupId!: number;
  public unitOfMeasurementDefaultId!: number | null;
  // public propertyItems?: PropertyItemAttributes[];
  // public propertyItems?: Array<number>;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Item.init(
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
      allowNull: true,
      field: "Description",
    },
    advertisementCount: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 0,
      field: "AdvertisementCount",
    },
    icon: { type: DataTypes.STRING, allowNull: true, field: "Icon" },
    image: { type: DataTypes.STRING, allowNull: true, field: "Image" },
    priority: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 0,
      field: "Priority",
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
      field: "IsActive",
    },
    minimumAdvertisementAmount: {
      type: DataTypes.DOUBLE,
      allowNull: true,
      field: "MinimumAdvertisementAmount",
    },
    categoryId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      references: { model: Category, key: "id" },
      field: "CategoryId",
    },
    groupId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      references: { model: Group, key: "id" },
      field: "GroupId",
    },
    unitOfMeasurementDefaultId: {
      type: DataTypes.BIGINT,
      allowNull: true,
      references: { model: UnitOfMeasurement, key: "id" },
      field: "UnitOfMeasurementDefaultId",
    },
    // propertyItems: {
    //   type: DataTypes.ARRAY(DataTypes.BIGINT),
    //   allowNull: true,
    //   field: "PropertyItems",
    // },
  },
  {
    sequelize,
    tableName: "Items",
    timestamps: true,
    createdAt: "CreatedAt",
    updatedAt: "UpdatedAt",
  }
);

// // Associations
// Item.belongsTo(Category, { foreignKey: "categoryId", as: "category" });
// Item.belongsTo(Group, { foreignKey: "groupId", as: "group" });
// Item.belongsTo(UnitOfMeasurement, {
//   foreignKey: "unitOfMeasurementDefaultId",
//   as: "unitOfMeasurement",
// });
// Item.hasMany(PropertyItem, { foreignKey: "itemId", as: "propertyItems" });

export default Item;
