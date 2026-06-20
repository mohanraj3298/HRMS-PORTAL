"use strict";
/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable("Projects", {
            projectId: {
                type: Sequelize.STRING,
                primaryKey: true,
            },
            name: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            description: {
                type: Sequelize.TEXT,
                allowNull: false,
            },
            createdAt: {
                defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
                type: Sequelize.DATE,
            },
            updatedAt: {
                defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
                type: Sequelize.DATE,
            },
        });
    },
    async down(queryInterface, Sequelize) {
        await queryInterface.dropTable("Projects");
    },
};
