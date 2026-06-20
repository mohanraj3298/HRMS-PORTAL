"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Experiences extends Model {
    static associate(models) {
      Experiences.belongsTo(models.Employees, {
        foreignKey: "employeeId",
      });
    }
  }
  Experiences.init(
    {
      companyName: DataTypes.STRING,
      jobTitle: DataTypes.STRING,
      employmentType: DataTypes.STRING,
      startDate: DataTypes.DATE,
      endDate: DataTypes.DATE,
      documents: DataTypes.STRING,
    },
    {
      sequelize,
      modelName: "Experiences",
    }
  );
  return Experiences;
};
