import { DataTypes } from "sequelize";
import db from "../common/mssql";
import Employees from "./employees";

const AttendanceRecords = db.sequelize.define(
  "AttendanceRecords",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    type: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    status: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    lossOfPayDays: {
      type: DataTypes.INTEGER,
      allowNull: true,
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
    leaveId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: "Leaves",
        key: "id",
      },
      onDelete: "NO ACTION",
    },
  },
  {
    timestamps: false,
    modelName: "AttendanceRecords",
    tableName: "AttendanceRecords",
  }
);

AttendanceRecords.belongsTo(Employees, { foreignKey: "employeeId" });

export default AttendanceRecords;
