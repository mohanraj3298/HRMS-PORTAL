import { DataTypes } from "sequelize";
import db from "../common/mssql";
import MetaDataCollectionItems from "./collectionItems";

const { sequelize } = db;

const MetaDataCollections = sequelize.define(
    "MetaDataCollections",
    {
        id: {
            autoIncrement: true,
            primaryKey: true,
            type: DataTypes.INTEGER,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: {
                name: "collectionName_constraint",
                msg: "Collection name must be unique",
            },
        },
    },
    {
        timestamps: false,
        modelName: "MetaDataCollections",
        tableName: "MetaDataCollections",
        indexes: [
            {
                unique: true,
                fields: ["name"],
            },
        ],
    }
);

MetaDataCollections.hasMany(MetaDataCollectionItems, {
    foreignKey: {
        allowNull: false,
        name: "MetaDataCollectionId",
    },
    onDelete: "CASCADE",
    as: "collectionItems",
});

MetaDataCollectionItems.belongsTo(MetaDataCollections, {
    foreignKey: "MetaDataCollectionId",
});

export default MetaDataCollections;
