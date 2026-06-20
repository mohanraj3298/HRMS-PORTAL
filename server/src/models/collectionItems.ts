import { DataTypes } from "sequelize";
import db from "../common/mssql";

const { sequelize } = db;

const MetaDataCollectionItems = sequelize.define(
    "MetaDataCollectionItems",
    {
        id: {
            autoIncrement: true,
            primaryKey: true,
            type: DataTypes.INTEGER,
        },
        key: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: {
                name: "collection_item_key_constraint",
                msg: "Item key must be unique",
            },
        },
        value: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: {
                name: "collection_item_value_constraint",
                msg: "Item value must be unique",
            },
        },
        MetaDataCollectionId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "MetaDataCollections",
                key: "id",
            },
            onDelete: "CASCADE",
        },
    },
    {
        timestamps: false,
        modelName: "MetaDataCollectionItems",
        tableName: "MetaDataCollectionItems",
        indexes: [
            {
                unique: true,
                fields: ["key"],
            },
            {
                unique: true,
                fields: ["value"],
            },
        ],
    }
);

export default MetaDataCollectionItems;
