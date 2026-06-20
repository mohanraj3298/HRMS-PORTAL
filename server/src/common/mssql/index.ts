import { Sequelize } from "sequelize";
import config from "../../config";

interface Db {
  sequelize: Sequelize;
  Sequelize: typeof Sequelize;
}

const db = {} as Db;

const sequelize = new Sequelize(
  config.mssqlConnect.database,
  config.mssqlConnect.username,
  config.mssqlConnect.password,
  {
    dialect: config.mssqlConnect.dialect,
    dialectOptions: config.mssqlConnect.dialectOptions,
    pool: config.mssqlConnect.pool,
    host: config.mssqlConnect.host,
    logging: false,
  }
);

db.sequelize = sequelize;
db.Sequelize = Sequelize;

export default db;
