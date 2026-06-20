"use strict";
/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable("AttendanceRecords", {
            id: {
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER,
            },
            date: {
                type: Sequelize.DATEONLY,
                allowNull: false,
            },
            type: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            status: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            lossOfPayDays: {
                type: Sequelize.INTEGER,
                allowNull: true,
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
            leaveId: {
                type: Sequelize.INTEGER,
                allowNull: true,
                references: {
                    model: "Leaves",
                    key: "id",
                },
                onDelete: "NO ACTION",
            },
        });
    },
    async down(queryInterface, Sequelize) {
        await queryInterface.dropTable("AttendanceRecords");
    },
};
