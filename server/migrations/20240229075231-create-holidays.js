"use strict";
/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable("Holidays", {
            id: {
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER,
            },
            eventDate: {
                type: Sequelize.DATE,
                allowNull: false,
                unique: true,
            },
            eventName: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            optional: {
                type: Sequelize.BOOLEAN,
                defaultValue: false,
            },
        });
    },
    async down(queryInterface, Sequelize) {
        await queryInterface.dropTable("Holidays");
    },
};
