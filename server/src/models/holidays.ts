import { DataTypes } from "sequelize";
import db from "../common/mssql";

const Holidays = db.sequelize.define(
    "Holidays",
    {
        id: {
            autoIncrement: true,
            primaryKey: true,
            type: DataTypes.INTEGER,
        },
        eventDate: {
            type: DataTypes.DATE,
            allowNull: false,
            unique: true,
        },
        eventName: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        optional: {
            type: DataTypes.BOOLEAN,
            defaultValue: false,
        },
    },
    {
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

export default Holidays;
