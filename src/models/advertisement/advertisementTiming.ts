// models/advertisement/advertisementTiming.ts
import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../../config/dataBase";

// Enum برای نوع زمان‌بندی
export enum TypeOfTime {
  single = 0,
  multi = 1,
}

// Interface ویژگی‌های مدل
export interface AdvertisementTimingAttributes {
  id: number;
  advertisementId: number;
  typeOfTime?: TypeOfTime | null;
  numberOfTimes?: number | null;
  startDate?: Date | null;
  endDate?: Date | null;
  renewal?: number | null;
  numberOfDays?: number | null;
  validityDays?: number | null;
  intervalBetweenTimes?: number | null;
  createdAt?: Date;
  updatedAt?: Date;
}

// Interface برای ایجاد رکورد جدید
export interface AdvertisementTimingCreationAttributes
  extends Optional<
    AdvertisementTimingAttributes,
    "id" | "createdAt" | "updatedAt"
  > {}

// کلاس مدل
class AdvertisementTiming
  extends Model<
    AdvertisementTimingAttributes,
    AdvertisementTimingCreationAttributes
  >
  implements AdvertisementTimingAttributes
{
  public id!: number;
  public advertisementId!: number;
  public typeOfTime?: TypeOfTime | null;
  public numberOfTimes?: number | null;
  public startDate?: Date | null;
  public endDate?: Date | null;
  public numberOfDays?: number | null;
  public intervalBetweenTimes?: number | null;
  public validityDays?: number | null;
  public renewal?: number | null;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

AdvertisementTiming.init(
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
      field: "Id",
    },
    advertisementId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      field: "AdvertisementId",
    },
    typeOfTime: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "TypeOfTime",
    },
    numberOfTimes: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "NumberOfTimes",
    },

    numberOfDays: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "NumberOfDays",
    },
    startDate: {
      type: DataTypes.DATE,
      allowNull: true,
      field: "StartDate",
    },
    endDate: {
      type: DataTypes.DATE,
      allowNull: true,
      field: "EndDate",
    },

    intervalBetweenTimes: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "IntervalBetweenTimes",
    },

    validityDays: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "ValidityDays",
    },

    renewal: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 0,
      field: "Renewal",
    },
  },
  {
    sequelize,
    tableName: "AdvertisementTimings",
    schema: "ByPro_Ali",
    timestamps: true,
    createdAt: "CreatedAt",
    updatedAt: "UpdatedAt",
  }
);

export default AdvertisementTiming;
