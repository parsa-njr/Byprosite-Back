// models/advertisement/advertisement.ts
import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../../config/dataBase";
import AdvertisementTiming from "../advertisement/advertisementTiming";
// Enums matching C# model
export enum Status {
  Draft = 0, // پیش نویس
  NeedToApproveTheAdmin = 1, // در انتظار تایید ادمین
  NotAccepted = 2, // بازگشت جهت ویرایش
  Published = 3, // انتشار
  Cancel = 4, // لغو
  Expired = 5, // منقضی
}

export enum UnitPriceType {
  PriceFromTenderAuction = 0, // قیمت از طریق مناقصه و مزایده
  Agree = 1, // توافقی
  FixedPrice = 2, // قیمت ثابت
}

export enum CurrencyUnit {
  Rial = 0, // ریال
  Dollars = 1, // دلار
  Dirham = 2, // درهم
  Euro = 3, // یورو
}

// Attributes interface for Sequelize
interface AdvertisementAttributes {
  id: number;
  categoryId: number;
  groupId: number;
  itemId: number;
  productDesc: string;

  status: Status; // maps to C# Status enum
  statusDescription: string;

  buySell: string;
  title: string;
  description: string;
  environmentalProperties: string;

  advertismentAmount: number; // maps to AdvertismentAmount in C#
  allowedQuantityForOrder: number; // maps to AllowedQuantityForOrder in C#

  unitId: string;
  unitPriceType: UnitPriceType;
  priceOfUnit: number;
  currencyUnit: CurrencyUnit;

  answeringPhone?: string;
  writtenResponse?: boolean;
  responseAddressId?: number;
  specialForm?: boolean;
  specialFormId?: number;
  sendUnitPrice: boolean;
  deliveryLocations?: string;
  responseAddress?: string;

  

  placeOfDeliveryId?: number;
  visiting: boolean;
  visitingStartTime?: string;
  visitingEndTime?: string;

  sample?: boolean;
  sampleAmount?: number;
  samplePrice?: number;
  unitOfMeasurementId?: number;

  chat?: boolean;
  priceInquiry?: boolean;
  testingWithoutSampling?: boolean;
  testingWithSampling?: boolean;
  loadingOrigin?: boolean;
  transportationOriginDestination?: boolean;
  unloadingDestination?: boolean;
  inspectionCertificates?: boolean;
  warehouseStorage?: boolean;

  itemUsageId?: number;
  finalPrice?: number;
  grossWeight?: number;
  netWeight?: number;
  pricingRateAtTimeOfRegistration?: number;
  version: number;

  userId?: number;
  isDraft?: boolean;

  createdAt?: Date;
  updatedAt?: Date;
}

// Attributes used during creation (id, timestamps optional)
interface AdvertisementCreationAttributes
  extends Optional<AdvertisementAttributes, "id" | "createdAt" | "updatedAt"> {}

// Sequelize model
class Advertisement
  extends Model<AdvertisementAttributes, AdvertisementCreationAttributes>
  implements AdvertisementAttributes
{
  public id!: number;
  public categoryId!: number;
  public groupId!: number;
  public itemId!: number;
  public productDesc!: string;

  public status!: Status;
  public statusDescription!: string;

  public buySell!: string;
  public title!: string;
  public description!: string;
  public environmentalProperties!: string;

  public advertismentAmount!: number;
  public allowedQuantityForOrder!: number;

  public unitId!: string;
  public unitPriceType!: UnitPriceType;
  public priceOfUnit!: number;
  public currencyUnit!: CurrencyUnit;

  public answeringPhone?: string;
  public writtenResponse?: boolean;
  // public responseAddressId?: number;
  public specialForm?: boolean;
  public specialFormId?: number;
  public sendUnitPrice!: boolean;

  public placeOfDeliveryId?: number;
  public finalPrice?: number;
  public visiting!: boolean;
  public visitingStartTime?: string;
  public visitingEndTime?: string;

  public sample?: boolean;
  public sampleAmount?: number;
  public samplePrice?: number;
  public unitOfMeasurementId?: number;
  public netWeight?: number;
  public grossWeight?: number;
  public pricingRateAtTimeOfRegistration?: number;

  public chat?: boolean;
  public priceInquiry?: boolean;
  public testingWithoutSampling?: boolean;
  public testingWithSampling?: boolean;
  public loadingOrigin?: boolean;
  public transportationOriginDestination?: boolean;
  public unloadingDestination?: boolean;
  public inspectionCertificates?: boolean;
  public warehouseStorage?: boolean;
  public responseAddress?: string;
  public deliveryLocations?: string;

  

  public itemUsageId?: number;
  public version!: number;
  public userId?: number;
  public isDraft?: boolean;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

// Sequelize init
Advertisement.init(
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
      field: "Id",
    },
    categoryId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      field: "CategoryId",
    },
    groupId: { type: DataTypes.BIGINT, allowNull: false, field: "GroupId" },
    itemId: { type: DataTypes.BIGINT, allowNull: false, field: "ItemId" },
    productDesc: {
      type: DataTypes.TEXT,
      allowNull: false,
      field: "ProductDesc",
    },

    status: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: Status.Draft,
      field: "Status",
    },
    statusDescription: {
      type: DataTypes.TEXT,
      allowNull: false,
      defaultValue: "",
      field: "StatusDescription",
    },

    buySell: { type: DataTypes.TEXT, allowNull: false, field: "BuySell" },
    title: { type: DataTypes.TEXT, allowNull: false, field: "Title" },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
      field: "Description",
    },
    environmentalProperties: {
      type: DataTypes.TEXT,
      allowNull: false,
      field: "EnvironmentalProperties",
    },

    advertismentAmount: {
      type: DataTypes.DOUBLE,
      allowNull: false,
      field: "AdvertismentAmount",
    },
    finalPrice: {
      type: DataTypes.DOUBLE,
      allowNull: false,
      field: "FinalPrice",
    },
    unitOfMeasurementId: {
      type: DataTypes.DOUBLE,
      allowNull: false,
      field: "UnitOfMeasurementId",
    },
    grossWeight: {
      type: DataTypes.DOUBLE,
      allowNull: false,
      field: "GrossWeight",
    },
    netWeight: {
      type: DataTypes.DOUBLE,
      allowNull: false,
      field: "NetWeight",
    },
    allowedQuantityForOrder: {
      type: DataTypes.DOUBLE,
      allowNull: false,
      field: "AllowedQuantityForOrder",
    },
    pricingRateAtTimeOfRegistration: {
      type: DataTypes.DOUBLE,
      allowNull: false,
      field: "PricingRateAtTimeOfRegistration",
    },

    unitId: { type: DataTypes.TEXT, allowNull: false, field: "UnitId" },
    unitPriceType: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "UnitPriceType",
    },
    priceOfUnit: {
      type: DataTypes.DOUBLE,
      allowNull: false,
      field: "PriceOfUnit",
    },
    currencyUnit: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "CurrencyUnit",
    },

    answeringPhone: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: "AnsweringPhone",
    },
    writtenResponse: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      field: "WrittenResponse",
    },
    // responseAddressId: {
    //   type: DataTypes.BIGINT,
    //   allowNull: true,
    //   field: "ResponseAddressId",
    // },
    responseAddress: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: "ResponseAddresss",
    },
    specialForm: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      field: "SpecialForm",
    },
    specialFormId: {
      type: DataTypes.BIGINT,
      allowNull: true,
      field: "SpecialFormId",
    },
    sendUnitPrice: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
      field: "SendUnitPrice",
    },

    deliveryLocations: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: "DeliveryLocations",
    },
    // placeOfDeliveryId: {
    //   type: DataTypes.BIGINT,
    //   allowNull: true,
    //   field: "PlaceOfDeliveryId",
    // },
    visiting: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
      field: "Visiting",
    },
    visitingStartTime: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: "VisitingStartTime",
    },
    visitingEndTime: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: "VisitingEndTime",
    },

    sample: { type: DataTypes.BOOLEAN, allowNull: true, field: "Sample" },
    sampleAmount: {
      type: DataTypes.DOUBLE,
      allowNull: true,
      field: "SampleAmount",
    },
    samplePrice: {
      type: DataTypes.DOUBLE,
      allowNull: true,
      field: "SamplePrice",
    },

    chat: { type: DataTypes.BOOLEAN, allowNull: true, field: "Chat" },
    priceInquiry: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      field: "PriceInquiry",
    },
    testingWithoutSampling: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      field: "TestingWithoutSampling",
    },
    testingWithSampling: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      field: "TestingWithSampling",
    },
    loadingOrigin: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      field: "LoadingOrigin",
    },
    transportationOriginDestination: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      field: "TransportationOriginDestination",
    },
    unloadingDestination: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      field: "UnloadingDestination",
    },
    inspectionCertificates: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      field: "InspectionCertificates",
    },
    warehouseStorage: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      field: "WarehouseStorage",
    },

    itemUsageId: {
      type: DataTypes.BIGINT,
      allowNull: true,
      field: "ItemUsageId",
    },
    version: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
      field: "Version",
    },

    userId: { type: DataTypes.BIGINT, allowNull: true, field: "UserId" },
    isDraft: { type: DataTypes.BOOLEAN, allowNull: true, field: "IsDraft" },
  },
  {
    sequelize,
    tableName: "Advertisements",
    schema: "ByPro_Ali",
    timestamps: true, // auto manages createdAt/updatedAt
    createdAt: "CreatedAt", // map to DB column
    updatedAt: "UpdatedAt",
  }
);

// assosiations
Advertisement.hasOne(AdvertisementTiming, {
  foreignKey: "advertisementId",
  as: "timing",
});
AdvertisementTiming.belongsTo(Advertisement, {
  foreignKey: "advertisementId",
  as: "advertisement",
});

export default Advertisement;
