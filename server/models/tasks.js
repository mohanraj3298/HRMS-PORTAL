"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
    class tasks extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {}
    }
    tasks.init(
        {
            taskId: DataTypes.STRING,
            name: DataTypes.STRING,
            description: DataTypes.TEXT,
            startDate: DataTypes.DATE,
            endDate: DataTypes.DATE,
            priority: DataTypes.STRING,
            status: DataTypes.STRING,
            assignedBy: DataTypes.STRING,
            completionDate: DataTypes.DATE,
            notes: DataTypes.TEXT,
        },
        {
            sequelize,
            timestamps: true,
            modelName: "Tasks",
            tableName: "Tasks",
        }
    );
    return tasks;
};
