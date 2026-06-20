"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class AcademicQualification extends Model {
    static associate(models) {
      AcademicQualification.belongsTo(models.Employees, {
        foreignKey: "employeeId",
      });
    }
  }
  AcademicQualification.init(
    {
      courseType: DataTypes.STRING,
      courseName: DataTypes.STRING,
      educationalInstitution: DataTypes.STRING,
      overallPercentage: DataTypes.STRING,
      yearOfPassing: DataTypes.DATE,
      documents: DataTypes.STRING,
    },
    {
      sequelize,
      modelName: "AcademicQualification",
    }
  );
  return AcademicQualification;
};
