"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Employees extends Model {
    static associate(models) {
      Employees.hasMany(models.AcademicQualifications, {
        foreignKey: {
          allowNull: false,
          name: "employeeId",
        },
        onDelete: "CASCADE",
        as: "academicInfo",
      });

      Employees.hasMany(models.Experiences, {
        foreignKey: {
          allowNull: false,
          name: "employeeId",
        },
        onDelete: "CASCADE",
        as: "experiences",
      });

      Employees.hasMany(models.TimeSheets, {
        foreignKey: {
          allowNull: false,
          name: "employeeId",
        },
        onDelete: "CASCADE",
        as: "timeSheets",
      });
    }
  }
  Employees.init(
    {
      isActive: DataTypes.BOOLEAN,
      employmentType: DataTypes.STRING,
      firstName: DataTypes.STRING,
      lastName: DataTypes.STRING,
      gender: DataTypes.STRING,
      dob: DataTypes.DATE,
      contactNumber: DataTypes.STRING,
      emailId: DataTypes.STRING,
      bloodGroup: DataTypes.STRING,
      aadhaarNumber: DataTypes.STRING,
      panNumber: DataTypes.STRING,
      fatherName: DataTypes.STRING,
      motherName: DataTypes.STRING,
      fatherContactNumber: DataTypes.STRING,
      motherContactNumber: DataTypes.STRING,
      religion: DataTypes.STRING,
      community: DataTypes.STRING,
      motherTongue: DataTypes.STRING,
      maritalStatus: DataTypes.STRING,
      addressLine1: DataTypes.STRING,
      addressLine2: DataTypes.STRING,
      city: DataTypes.STRING,
      pincode: DataTypes.INTEGER,
      department: DataTypes.STRING,
      designation: DataTypes.STRING,
      dateOfJoining: DataTypes.DATE,
      bankAccountNumber: DataTypes.STRING,
      bankAccountHolderName: DataTypes.STRING,
      bankAccountIFSCCode: DataTypes.STRING,
      createdAt: DataTypes.DATE,
      updatedAt: DataTypes.DATE,
      profilePhoto: DataTypes.STRING,
    },
    {
      sequelize,
      modelName: "Employees",
    }
  );
  return Employees;
};
