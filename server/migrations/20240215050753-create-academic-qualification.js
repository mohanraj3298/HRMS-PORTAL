"use strict";
/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable("AcademicQualifications", {
            id: {
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER,
            },
            courseType: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            courseName: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            educationalInstitution: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            overallPercentage: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            yearOfPassing: {
                type: Sequelize.DATE,
                allowNull: false,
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
        });
    },
    async down(queryInterface, Sequelize) {
        await queryInterface.dropTable("AcademicQualifications");
    },
};
