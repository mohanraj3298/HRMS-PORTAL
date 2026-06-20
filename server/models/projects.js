"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Projects extends Model {
    static associate(models) {
      Projects.hasMany(models.tasks, {
        foreignKey: {
          name: "projectId",
          allowNull: false,
        },
        onDelete: "CASCADE",
      });

      Projects.hasMany(models.Sprints, {
        foreignKey: {
          name: "projectId",
          allowNull: false,
        },
        as: "sprints",
        onDelete: "CASCADE",
      });
    }
  }
  Projects.init(
    {
      projectId: DataTypes.STRING,
      name: DataTypes.STRING,
      description: DataTypes.TEXT,
      status: DataTypes.STRING,
    },
    {
      sequelize,
      timestamps: true,
      modelName: "Projects",
      tableName: "Projects",
    }
  );
  return Projects;
};
