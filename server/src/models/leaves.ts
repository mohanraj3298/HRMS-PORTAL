import { DataTypes } from "sequelize";
import db from "../common/mssql";
import Employees from "./employees";

const { sequelize, Sequelize } = db;

const Leaves = sequelize.define(
  "Leaves",
  {
    id: {
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.INTEGER,
    },
    dateTo: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    dateFrom: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    totalLeaveDays: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    reason: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    status: {
      type: DataTypes.STRING,
      defaultValue: "Pending",
    },
    remainingOfLeaveDays: {
      type: DataTypes.INTEGER,
    },
    additionalComment: {
      type: DataTypes.TEXT,
    },
    leaveTypeId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "LeaveTypes",
        key: "id",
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
    modelName: "Leaves",
    tableName: "Leaves",
  }
);

export default Leaves;

Leaves.belongsTo(Employees, { foreignKey: "employeeId" });
