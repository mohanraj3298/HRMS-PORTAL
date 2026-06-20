import { DataTypes } from "sequelize";
import db from "../common/mssql";
import Employees from "./employees";
import TimeSheets from "./timesheets";

const { sequelize, Sequelize } = db;

const Tasks = sequelize.define(
  "Tasks",
  {
    taskId: {
      type: DataTypes.STRING,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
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
    priority: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    status: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "Not Assigned",
    },
    assignedBy: {
      type: DataTypes.STRING,
    },
    completionDate: {
      type: DataTypes.DATE,
    },
    notes: {
      type: DataTypes.TEXT,
    },
    projectId: {
      type: DataTypes.STRING,
      allowNull: false,
      references: {
        model: "Projects",
        key: "projectId",
      },
      onDelete: "CASCADE",
    },
    sprintId: {
      type: DataTypes.STRING,
      allowNull: true,
      references: {
        model: "Sprints",
        key: "sprintId",
      },
      onDelete: "NO ACTION",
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
    modelName: "Tasks",
    tableName: "Tasks",
    hooks: {
      beforeSave: async (task: any, _options) => {
        const lastTask = await Tasks.findOne({
          where: { projectId: task.projectId },
          order: [["taskId", "DESC"]],
        });
        const lastTaskId = Number(lastTask?.taskId.slice(-3) || 0) + 1;
        task.taskId = `${task.projectId}T${lastTaskId
          .toString()
          .padStart(3, "0")}`;
      },
    },
  }
);

Employees.hasMany(Tasks, {
  foreignKey: {
    allowNull: true,
    name: "employeeId",
  },
  onDelete: "CASCADE",
});

Tasks.hasMany(TimeSheets, {
  foreignKey: {
    name: "taskId",
    allowNull: false,
  },
  onDelete: "NO ACTION",
});

export default Tasks;
