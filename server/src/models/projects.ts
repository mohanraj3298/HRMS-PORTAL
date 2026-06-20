import { DataTypes } from "sequelize";
import db from "../common/mssql";
import Sprints from "./sprint";
import Tasks from "./tasks";

const { sequelize, Sequelize } = db;

const Projects = sequelize.define(
  "Projects",
  {
    projectId: {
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
    status: {
      type: DataTypes.STRING,
      allowNull: true,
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
    modelName: "Projects",
    tableName: "Projects",
    hooks: {
      beforeCreate: async (project: any, _options) => {
        const lastProject = await Projects.findOne({
          order: [["projectId", "DESC"]],
        });
        const lastProjectId = Number(lastProject?.projectId.slice(4) || 0) + 1;
        project.projectId = `PROJ${lastProjectId.toString().padStart(4, "0")}`;
      },
    },
  }
);

Projects.hasMany(Tasks, {
  foreignKey: {
    name: "projectId",
    allowNull: false,
  },
  onDelete: "CASCADE",
});

Projects.hasMany(Sprints, {
  foreignKey: {
    name: "projectId",
    allowNull: false,
  },
  as: "sprints",
  onDelete: "CASCADE",
});

export default Projects;
