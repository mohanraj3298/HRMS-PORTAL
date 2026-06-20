"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
    class holiday extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    }
    holiday.init(
        {
            eventDate: DataTypes.DATE,
            eventName: DataTypes.STRING,
            optional: DataTypes.BOOLEAN,
        },
        {
            sequelize,
            timestamps: false,
            modelName: "Holidays",
            tableName: "Holidays",
            indexes: [
                {
                    unique: true,
                    fields: ["eventDate"],
                },
            ],
        }
    );
    return holiday;
};
