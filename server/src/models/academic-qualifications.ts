import { DataTypes } from "sequelize";
import db from "../common/mssql";

const { sequelize } = db;

const AcademicQualifications = sequelize.define(
  "AcademicQualifications",
  {
    id: {
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.INTEGER,
    },
    courseType: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    courseName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    educationalInstitution: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    overallPercentage: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    yearOfPassing: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    employeeId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "Employees",
        key: "empId",
      },
      onDelete: "CASCADE",
    },
    documents: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    timestamps: false,
    modelName: "AcademicQualifications",
    tableName: "AcademicQualifications",
  }
);

export default AcademicQualifications;
