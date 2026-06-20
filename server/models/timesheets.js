"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class TimeSheets extends Model {
    static associate(models) {}
  }
  TimeSheets.init(
    {
      timeSheetId: DataTypes.INTEGER,
      sunday: DataTypes.FLOAT,
      monday: DataTypes.FLOAT,
      tuesday: DataTypes.FLOAT,
      wednesday: DataTypes.FLOAT,
      thursday: DataTypes.FLOAT,
      friday: DataTypes.FLOAT,
      saturday: DataTypes.FLOAT,
      status: DataTypes.STRING,
      notes: DataTypes.TEXT,
      comments: DataTypes.TEXT,
    },
    {
      sequelize,
      timestamps: true,
      modelName: "TimeSheets",
      tableName: "TimeSheets",
    }
  );
  return TimeSheets;
};
