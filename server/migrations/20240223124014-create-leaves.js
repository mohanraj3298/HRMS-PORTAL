"use strict";
/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable("Leaves", {
            id: {
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER,
            },
            dateTo: {
                type: Sequelize.DATEONLY,
                allowNull: false,
            },
            dateFrom: {
                type: Sequelize.DATEONLY,
                allowNull: false,
            },
            totalLeaveDays: {
                type: Sequelize.INTEGER,
                allowNull: false,
            },
            reason: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            status: {
                type: Sequelize.STRING,
                defaultValue: "Pending",
            },
            remainingOfLeaveDays: {
                type: Sequelize.INTEGER,
            },
            additionalComment: {
                type: Sequelize.TEXT,
            },
            leaveTypeId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: "LeaveTypes",
                    key: "id",
                },
            },
            employeeId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: "Employees",
                    key: "empId",
                },
                onDelete: "CASCADE",
            },
            createdAt: {
                type: Sequelize.DATE,
                defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
            },
            updatedAt: {
                type: Sequelize.DATE,
                defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
            },
        });
    },
    async down(queryInterface, Sequelize) {
        await queryInterface.dropTable("Leaves");
    },
};
