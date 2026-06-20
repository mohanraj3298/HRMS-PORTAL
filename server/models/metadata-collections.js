"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
    class MetaDataCollections extends Model {
        static associate(models) {
            MetaDataCollections.hasMany(models.MetaDataCollectionItems, {
                foreignKey: {
                    allowNull: false,
                    name: "MetaDataCollectionId",
                },
                onDelete: "CASCADE",
                as: "collectionItems",
            });
        }
    }
    MetaDataCollections.init(
        {
            name: DataTypes.STRING,
        },
        {
            sequelize,
            timestamps: false,
            modelName: "MetaDataCollections",
            indexes: [
                {
                    unique: true,
                    fields: ["name"],
                },
            ],
        }
    );
    return MetaDataCollections;
};
