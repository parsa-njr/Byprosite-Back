import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../config/dataBase";

interface UserAttributes {
  id: number;
  firstName?: string | null;
  lastName?: string | null;
  userVerificationLevel: number;
  userName: string;
  normalizedUserName?: string | null;
  email?: string | null;
  normalizedEmail?: string | null;
  emailConfirmed: boolean;
  passwordHash?: string | null;
  securityStamp?: string | null;
  concurrencyStamp?: string | null;
  phoneNumber?: string | null;
  phoneNumberConfirmed: boolean;
  twoFactorEnabled: boolean;
  lockoutEnd?: Date | null;
  lockoutEnabled: boolean;
  accessFailedCount: number;
  customerLegalStatus: number;

  createdAt?: Date;
  updatedAt?: Date;
}

type UserCreationAttributes = Optional<
  UserAttributes,
  | "id"
  | "firstName"
  | "lastName"
  | "normalizedUserName"
  | "email"
  | "normalizedEmail"
  | "passwordHash"
  | "securityStamp"
  | "concurrencyStamp"
  | "phoneNumber"
  | "lockoutEnd"
>;

export class User
  extends Model<UserAttributes, UserCreationAttributes>
  implements UserAttributes
{
  public id!: number;
  public firstName!: string | null;
  public lastName!: string | null;
  public userVerificationLevel!: number;
  public userName!: string;
  public normalizedUserName!: string | null;
  public email!: string | null;
  public normalizedEmail!: string | null;
  public emailConfirmed!: boolean;
  public passwordHash!: string | null;
  public securityStamp!: string | null;
  public concurrencyStamp!: string | null;
  public phoneNumber!: string | null;
  public phoneNumberConfirmed!: boolean;
  public twoFactorEnabled!: boolean;
  public lockoutEnd!: Date | null;
  public lockoutEnabled!: boolean;
  public accessFailedCount!: number;
  public customerLegalStatus!: number;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

User.init(
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
      field: "Id",
    },
    firstName: { type: DataTypes.STRING, allowNull: true, field: "FirstName" },
    lastName: { type: DataTypes.STRING, allowNull: true, field: "LastName" },
    userVerificationLevel: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
      field: "UserVerificationLevel",
    },
    userName: {
      type: DataTypes.STRING(256),
      allowNull: false,
      field: "UserName",
    },
    normalizedUserName: {
      type: DataTypes.STRING(256),
      allowNull: true,
      field: "NormalizedUserName",
    },
    email: { type: DataTypes.STRING(256), allowNull: true, field: "Email" },
    normalizedEmail: {
      type: DataTypes.STRING(256),
      allowNull: true,
      field: "NormalizedEmail",
    },
    emailConfirmed: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
      field: "EmailConfirmed",
    },
    passwordHash: {
      type: DataTypes.STRING,
      allowNull: true,
      field: "PasswordHash",
    },
    securityStamp: {
      type: DataTypes.STRING,
      allowNull: true,
      field: "SecurityStamp",
    },
    concurrencyStamp: {
      type: DataTypes.STRING,
      allowNull: true,
      field: "ConcurrencyStamp",
    },
    phoneNumber: {
      type: DataTypes.STRING,
      allowNull: true,
      field: "PhoneNumber",
    },
    phoneNumberConfirmed: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
      field: "PhoneNumberConfirmed",
    },
    twoFactorEnabled: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
      field: "TwoFactorEnabled",
    },
    lockoutEnd: { type: DataTypes.DATE, allowNull: true, field: "LockoutEnd" },
    lockoutEnabled: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
      field: "LockoutEnabled",
    },
    accessFailedCount: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
      field: "AccessFailedCount",
    },
    customerLegalStatus: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
      field: "CustomerLegalStatus",
    },
  },
  {
    sequelize,
    tableName: "Users",
    modelName: "User",
    timestamps: true,
    createdAt: "CreatedAt",
    updatedAt: "UpdatedAt",
  }
);

export default User;
