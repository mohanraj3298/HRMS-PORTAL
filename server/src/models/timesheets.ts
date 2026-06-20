import { DataTypes } from "sequelize";
import db from "../common/mssql";
import Employees from "./employees";

const { sequelize, Sequelize } = db;

const TimeSheets = sequelize.define(
  "TimeSheets",
  {
    timeSheetId: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    sunday: {
      type: DataTypes.FLOAT,
      allowNull: true,
    },
    monday: {
      type: DataTypes.FLOAT,
      allowNull: true,
    },
    tuesday: {
      type: DataTypes.FLOAT,
      allowNull: true,
    },
    wednesday: {
      type: DataTypes.FLOAT,
      allowNull: true,
    },
    thursday: {
      type: DataTypes.FLOAT,
      allowNull: true,
    },
    friday: {
      type: DataTypes.FLOAT,
      allowNull: true,
    },
    saturday: {
      type: DataTypes.FLOAT,
      allowNull: true,
    },
    status: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    comments: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    employeeId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: "Employees",
        key: "empId",
      },
      onDelete: "CASCADE",
    },
    taskId: {
      type: DataTypes.STRING,
      allowNull: true,
      references: {
        model: "Tasks",
        key: "taskId",
      },
      onDelete: "NO ACTION",
    },
    createdAt: {
      type: DataTypes.DATE,
      defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
    },
    updatedAt: {
      type: DataTypes.DATE,
      defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
    },
  },
  {
    timestamps: true,
    modelName: "TimeSheets",
    tableName: "TimeSheets",
  }
);

Employees.hasMany(TimeSheets, {
  foreignKey: {
    allowNull: false,
    name: "employeeId",
  },
  onDelete: "CASCADE",
  as: "timeSheets",
});

TimeSheets.belongsTo(Employees, { foreignKey: "employeeId" });

export default TimeSheets;
