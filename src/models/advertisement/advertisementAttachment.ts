import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../../config/dataBase";

// ---- ENUMS ---- (numeric, matching C# style)
export enum AttachmentType {
  Rar = 0,
  Zip = 1,
  Pdf = 2,
  Exel = 3,
  Word = 4,
  Image = 5,
}

export enum AttachmentSegmentType {
  MainImage = 0,
  Images = 1,
  Physical = 2,
  Chemical = 3,
  Enviromental = 4,
  SpecialForm = 5,
}

// ---- ATTRIBUTES ----
export interface AdvertisementAttachmentAttributes {
  id: number;
  AdvertisementId: number;
  Type: AttachmentType;
  AdvertisementSegment: AttachmentSegmentType;
  Title?: string | null;
  Description?: string | null;
  FileName: string;
  FilePath?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

// Optional for create
export type AdvertisementAttachmentCreationAttributes = Optional<
  AdvertisementAttachmentAttributes,
  "id" | "createdAt" | "updatedAt" | "Title" | "Description"
>;

// ---- MODEL ----
class AdvertisementAttachment
  extends Model<
    AdvertisementAttachmentAttributes,
    AdvertisementAttachmentCreationAttributes
  >
  implements AdvertisementAttachmentAttributes
{
  public id!: number;
  public AdvertisementId!: number;
  public Type!: AttachmentType;
  public AdvertisementSegment!: AttachmentSegmentType;
  public Title?: string | null;
  public Description?: string | null;
  public FileName!: string;
  public FilePath?: string;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

AdvertisementAttachment.init(
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    AdvertisementId: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    Type: {
      type: DataTypes.INTEGER, // ✅ stored as number
      allowNull: false,
    },
    AdvertisementSegment: {
      type: DataTypes.INTEGER, // ✅ stored as number
      allowNull: false,
    },
    Title: {
      type: DataTypes.STRING,
      allowNull: true, // ✅ make nullable
    },
    Description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    FileName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    FilePath: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: "AdvertisementAttachments",
    modelName: "AdvertisementAttachment",
  }
);

export default AdvertisementAttachment;
