import { DataTypes } from "sequelize";
import db from "../common/mssql";
import Leaves from "./leaves";

const LeaveTypes = db.sequelize.define(
  "LeaveTypes",
  {
    id: {
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.INTEGER,
    },
    leaveType: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: {
        name: "leave_type_constraint",
        msg: "LeaveType must be unique",
      },
    },
    leaveDaysCount: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    timestamps: false,
    modelName: "LeaveTypes",
    tableName: "LeaveTypes",
    indexes: [
      {
        unique: true,
        fields: ["leaveType"],
      },
    ],
  }
);

export default LeaveTypes;
