import { DataTypes } from "sequelize";
import db from "../common/mssql";

const { sequelize } = db;

const Experiences = sequelize.define(
  "Experiences",
  {
    id: {
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.INTEGER,
    },
    companyName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    jobTitle: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    employmentType: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    startDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    endDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    yearOfExperience: {
      type: DataTypes.VIRTUAL,
      get() {
        const startDate = this.getDataValue("startDate");
        const endDate = this.getDataValue("endDate");
        const monthInterval =
          endDate.getFullYear() * 12 +
          endDate.getMonth() -
          (startDate.getFullYear() * 12 + startDate.getMonth());
        const experience = parseFloat((monthInterval / 12).toFixed(1));
        return experience;
      },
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
    modelName: "Experiences",
    tableName: "Experiences",
  }
);

Experiences.prototype.toJSON = function () {
  const values = { ...this.get() };
  values.yearOfExperience = values.yearOfExperience;
  const formattedExperience = {
    id: values.id,
    companyName: values.companyName,
    jobTitle: values.jobTitle,
    employmentType: values.employmentType,
    startDate: values.startDate,
    endDate: values.endDate,
    yearOfExperience: values.yearOfExperience,
    employeeId: values.employeeId,
    documents: values.documents,
  };
  return formattedExperience;
};

export default Experiences;
