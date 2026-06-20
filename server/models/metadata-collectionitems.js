"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
    class MetaDataCollectionItems extends Model {
        static associate(models) {
            MetaDataCollectionItems.belongsTo(models.MetaDataCollections, {
                foreignKey: "MetaDataCollectionId",
            });
        }
    }
    MetaDataCollectionItems.init(
        {
            key: DataTypes.STRING,
            value: DataTypes.STRING,
        },
        {
            sequelize,
            modelName: "MetaDataCollectionItems",
            timestamps: false,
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
    return MetaDataCollectionItems;
};
