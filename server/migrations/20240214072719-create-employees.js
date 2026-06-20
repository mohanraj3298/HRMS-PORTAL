"use strict";
/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable("Employees", {
            empId: {
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER,
            },
            isActive: {
                type: Sequelize.BOOLEAN,
                defaultValue: true,
            },
            employmentType: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            firstName: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            lastName: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            gender: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            dob: {
                type: Sequelize.DATE,
                allowNull: false,
            },
            contactNumber: {
                type: Sequelize.INTEGER,
                allowNull: false,
            },
            emailId: {
                type: Sequelize.STRING,
                allowNull: false,
                validate: {
                    isEmail: true,
                },
            },
            bloodGroup: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            aadhaarNumber: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            panNumber: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            fatherName: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            motherName: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            fatherContactNumber: {
                type: Sequelize.INTEGER,
                allowNull: false,
            },
            motherContactNumber: {
                type: Sequelize.INTEGER,
                allowNull: false,
            },
            religion: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            community: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            motherTongue: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            maritalStatus: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            addressLine1: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            addressLine2: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            city: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            pincode: {
                type: Sequelize.INTEGER,
                allowNull: false,
            },
            department: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            designation: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            dateOfJoining: {
                type: Sequelize.DATE,
                allowNull: false,
            },
            bankAccountNumber: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            bankAccountHolderName: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            bankAccountIFSCCode: {
                type: Sequelize.STRING,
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
        await queryInterface.dropTable("Employees");
    },
};
