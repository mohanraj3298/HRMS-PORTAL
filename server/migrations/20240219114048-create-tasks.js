"use strict";
/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable("Tasks", {
            taskId: {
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
            startDate: {
                type: Sequelize.DATE,
                allowNull: false,
            },
            endDate: {
                type: Sequelize.DATE,
                allowNull: false,
            },
            priority: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            status: {
                type: Sequelize.STRING,
                allowNull: false,
                defaultValue: "Not Assigned",
            },
            assignedBy: {
                type: Sequelize.STRING,
            },
            completionDate: {
                type: Sequelize.DATE,
            },
            notes: {
                type: Sequelize.TEXT,
            },
            projectId: {
                type: Sequelize.STRING,
                allowNull: false,
                references: {
                    model: "Projects",
                    key: "projectId",
                },
                onDelete: "CASCADE",
            },
            employeeId: {
                type: Sequelize.INTEGER,
                allowNull: true,
                references: {
                    model: "Employees",
                    key: "empId",
                },
                onDelete: "CASCADE",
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
        await queryInterface.dropTable("Tasks");
    },
};
