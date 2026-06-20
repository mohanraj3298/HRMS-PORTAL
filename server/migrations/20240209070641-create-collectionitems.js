"use strict";
/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable("MetaDataCollectionItems", {
            id: {
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER,
            },
            key: {
                type: Sequelize.STRING,
                allowNull: false,
                unique: {
                    name: "collection_item_key_constraint",
                    msg: "Item key must be unique",
                },
            },
            value: {
                type: Sequelize.STRING,
                allowNull: false,
                unique: {
                    name: "collection_item_value_constraint",
                    msg: "Item value must be unique",
                },
            },
            MetaDataCollectionId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: "MetaDataCollections",
                    key: "id",
                },
                onDelete: "CASCADE",
            },
        });
    },
    async down(queryInterface, Sequelize) {
        await queryInterface.dropTable("MetaDataCollectionItems");
    },
};
