"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
    class attendances extends Model {
        static associate(models) {}
    }
    attendances.init(
        {
            date: DataTypes.DATEONLY,
            type: DataTypes.STRING,
            status: DataTypes.STRING,
            lossOfPayDays: DataTypes.INTEGER,
        },
        {
            sequelize,
            timestamps: false,
            modelName: "AttendanceRecords",
            tableName: "AttendanceRecords",
        }
    );
    return attendances;
};
