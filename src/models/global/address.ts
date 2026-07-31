import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../../config/dataBase";

// Enum عددی برای type
export enum AddressType {
  Habitat = 1,
  HeadOffice = 2,
  Company = 3,
  SalesOffice = 4,
  Cellar = 5,
}

interface AddressAttributes {
  id: number;
  addressValue: string;
  addressDescription?: string | null;
  type: AddressType;
  lat?: number | null;
  lng?: number | null;
  userId?: number | null;
  isDefault: boolean;
  provinceId?: number | null;
  countyId?: number | null;
  cityId?: number | null;
  createdAt?: Date;
  updatedAt?: Date;
}

type AddressCreationAttributes = Optional<AddressAttributes, "id">;

export class Address
  extends Model<AddressAttributes, AddressCreationAttributes>
  implements AddressAttributes
{
  public id!: number;
  public addressValue!: string;
  public addressDescription!: string | null;
  public type!: AddressType;
  public lat!: number | null;
  public lng!: number | null;
  public userId!: number | null;
  public isDefault!: boolean;
  public provinceId!: number | null;
  public countyId!: number | null;
  public cityId!: number | null;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Address.init(
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
      field: "Id",
    },
    addressValue: {
      type: DataTypes.TEXT,
      allowNull: false,
      field: "AddressValue",
    },
    addressDescription: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: "AddressDescription",
    },
    type: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "Type",
    },
    lat: {
      type: DataTypes.DOUBLE,
      allowNull: true,
      field: "Lat",
    },
    lng: {
      type: DataTypes.DOUBLE,
      allowNull: true,
      field: "Lng",
    },
    userId: {
      type: DataTypes.BIGINT,
      allowNull: true,
      field: "UserId",
    },
    isDefault: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
      field: "IsDefault",
    },
    provinceId: {
      type: DataTypes.BIGINT,
      allowNull: true,
      field: "ProvinceId",
    },
    countyId: {
      type: DataTypes.BIGINT,
      allowNull: true,
      field: "CountyId",
    },
    cityId: {
      type: DataTypes.BIGINT,
      allowNull: true,
      field: "CityId",
    },
  },
  {
    sequelize,
    tableName: "Addresses",
    modelName: "Address",
    timestamps: true,
    createdAt: "CreatedAt",
    updatedAt: "UpdatedAt",
  }
);

export default Address;
