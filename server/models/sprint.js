"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Sprints extends Model {
    static associate(models) {
      Sprints.hasMany(models.tasks, {
        foreignKey: {
          name: "sprintId",
          allowNull: true,
        },
        onDelete: "NO ACTION",
      });
    }
  }

  Sprints.init(
    {
      sprintId: DataTypes.STRING,
      status: DataTypes.STRING,
      startDate: DataTypes.DATE,
      endDate: DataTypes.DATE,
    },
    {
      sequelize,
      timestamps: true,
      modelName: "Sprints",
      tableName: "Sprints",
    }
  );
  return Sprints;
};
