import {
  DataTypes,
  Model,
  Optional,
  Association,
  HasManyGetAssociationsMixin,
} from "sequelize";
import sequelize from "../../config/dataBase";

/* -------------------------------
   Province Model
-------------------------------- */
interface ProvinceAttributes {
  id: number;
  title: string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface ProvinceCreationAttributes
  extends Optional<ProvinceAttributes, "id"> {}

class Province
  extends Model<ProvinceAttributes, ProvinceCreationAttributes>
  implements ProvinceAttributes
{
  public id!: number;
  public title!: string;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  // Association: Province hasMany Cities
  public getCities!: HasManyGetAssociationsMixin<City>;
  public readonly cities?: City[];

  public static associations: {
    cities: Association<Province, City>;
  };
}

Province.init(
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
      field: "Id",
    },
    title: { type: DataTypes.STRING, allowNull: false, field: "Title" },
  },
  {
    sequelize,
    tableName: "Provinces",
    timestamps: true,
    createdAt: "CreatedAt",
    updatedAt: "UpdatedAt",
  }
);

/* -------------------------------
   County Model
-------------------------------- */
interface CountyAttributes {
  id: number;
  title: string;
  provinceId: number;
  createdAt?: Date;
  updatedAt?: Date;
}

interface CountyCreationAttributes extends Optional<CountyAttributes, "id"> {}

class County
  extends Model<CountyAttributes, CountyCreationAttributes>
  implements CountyAttributes
{
  public id!: number;
  public title!: string;
  public provinceId!: number;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  // Association: County belongsTo Province
  public readonly province?: Province;
}

County.init(
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
      field: "Id",
    },
    title: { type: DataTypes.STRING, allowNull: false, field: "Title" },
    provinceId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      references: { model: Province, key: "id" },
      field: "ProvinceId",
    },
  },
  {
    sequelize,
    tableName: "Counties",
    timestamps: true,
    createdAt: "CreatedAt",
    updatedAt: "UpdatedAt",
  }
);

/* -------------------------------
   City Model
-------------------------------- */
interface CityAttributes {
  id: number;
  title: string;
  provinceId: number;
  createdAt?: Date;
  updatedAt?: Date;
}

interface CityCreationAttributes extends Optional<CityAttributes, "id"> {}

class City
  extends Model<CityAttributes, CityCreationAttributes>
  implements CityAttributes
{
  public id!: number;
  public title!: string;
  public provinceId!: number;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  // Association: City belongsTo Province
  public readonly province?: Province;
}

City.init(
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
      field: "Id",
    },
    title: { type: DataTypes.STRING, allowNull: false, field: "Title" },
    provinceId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      references: { model: Province, key: "id" },
      field: "ProvinceId",
    },
  },
  {
    sequelize,
    tableName: "Cities",
    timestamps: true,
    createdAt: "CreatedAt",
    updatedAt: "UpdatedAt",
  }
);

/* -------------------------------
   Associations
-------------------------------- */
Province.hasMany(County, { foreignKey: "provinceId", as: "counties" });
Province.hasMany(City, { foreignKey: "provinceId", as: "cities" });
County.belongsTo(Province, { foreignKey: "provinceId", as: "province" });
City.belongsTo(Province, { foreignKey: "provinceId", as: "province" });

export { Province, County, City };
