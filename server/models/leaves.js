"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
    class Leave extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {}
    }
    Leave.init(
        {
            dateTo: DataTypes.DATEONLY,
            dateFrom: DataTypes.DATEONLY,
            totalLeaveDays: DataTypes.INTEGER,
            reason: DataTypes.STRING,
            status: DataTypes.STRING,
            remainingOfLeaveDays: DataTypes.INTEGER,
            additionalComment: DataTypes.TEXT,
        },
        {
            sequelize,
            modelName: "Leaves",
            tableName: "Leaves",
            timestamps: true,
        }
    );
    return Leave;
};
