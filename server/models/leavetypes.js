"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
    class LeaveType extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
            LeaveType.hasMany("Leaves", {
                foreignKey: {
                    allowNull: false,
                    name: "leaveTypeId",
                },
            });
        }
    }
    LeaveType.init(
        {
            leaveType: DataTypes.STRING,
            leaveDaysCount: DataTypes.INTEGER,
        },
        {
            sequelize,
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
    return LeaveType;
};
