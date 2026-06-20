"use strict";
/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable("LeaveTypes", {
            id: {
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER,
            },
            leaveType: {
                type: Sequelize.STRING,
                allowNull: false,
                unique: {
                    name: "leave_type_constraint",
                    msg: "LeaveType must be unique",
                },
            },
            leaveDaysCount: {
                type: Sequelize.INTEGER,
                allowNull: false,
            },
        });
    },
    async down(queryInterface, Sequelize) {
        await queryInterface.dropTable("LeaveTypes");
    },
};
