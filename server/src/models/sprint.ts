import { DataTypes } from "sequelize";
import db from "../common/mssql";
import { calculateDaysCountAndStatus } from "../common/utils/helpers";
import Tasks from "./tasks";

const { sequelize, Sequelize } = db;

const Sprints = sequelize.define(
  "Sprints",
  {
    sprintId: {
      type: DataTypes.STRING,
      primaryKey: true,
    },
    startDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    endDate: {
      type: DataTypes.DATE,
      allowNull: false,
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
    status: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "Started",
    },
    daysCount: {
      type: DataTypes.VIRTUAL,
      get() {
        const now = new Date();
        now.setHours(0, 0, 0, 0);
        const start = this.getDataValue("startDate");
        const end = this.getDataValue("endDate");

        if (!start || !end || end < now) {
          return 0;
        }

        const { daysCount } = calculateDaysCountAndStatus(
          new Date(start),
          new Date(end)
        );
        return daysCount;
      },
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
    modelName: "Sprints",
    tableName: "Sprints",
  }
);

Sprints.hasMany(Tasks, {
  foreignKey: {
    name: "sprintId",
    allowNull: true,
  },
  onDelete: "NO ACTION",
});

Sprints.prototype.toJSON = function () {
  const {
    sprintId,
    startDate,
    endDate,
    projectId,
    status,
    daysCount,
    createdAt,
    updatedAt,
  } = this.get();

  return {
    sprintId,
    startDate,
    endDate,
    projectId,
    status,
    daysCount,
    createdAt,
    updatedAt,
  };
};

export default Sprints;
