"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Update columns to new column type
    await queryInterface.changeColumn("Employees", "contactNumber", {
      type: Sequelize.STRING,
      validate: {
        isNumeric: true,
        len: [10, 10],
      },
      allowNull: false,
    });
    await queryInterface.changeColumn("Employees", "fatherContactNumber", {
      type: Sequelize.STRING,
      allowNull: false,
      validate: {
        isNumeric: true,
        len: [10, 10],
      },
    });
    await queryInterface.changeColumn("Employees", "motherContactNumber", {
      type: Sequelize.STRING,
      allowNull: false,
      validate: {
        isNumeric: true,
        len: [10, 10],
      },
    });
    await queryInterface.changeColumn("Employees", "aadhaarNumber", {
      type: Sequelize.STRING,
      allowNull: false,
      validate: {
        isNumeric: true,
        len: [12, 12],
      },
    });
    await queryInterface.changeColumn("Employees", "bankAccountNumber", {
      type: Sequelize.STRING,
      allowNull: false,
      validate: {
        isNumeric: true,
      },
    });
  },

  async down(queryInterface, Sequelize) {
    // Revert changes back to previous column type
    await queryInterface.changeColumn("Employees", "contactNumber", {
      type: Sequelize.INTEGER,
      allowNull: false,
    });
    await queryInterface.changeColumn("Employees", "fatherContactNumber", {
      type: Sequelize.INTEGER,
      allowNull: false,
    });
    await queryInterface.changeColumn("Employees", "motherContactNumber", {
      type: Sequelize.INTEGER,
      allowNull: false,
    });
    await queryInterface.changeColumn("Employees", "aadhaarNumber", {
      type: Sequelize.STRING,
      allowNull: false,
    });
    await queryInterface.changeColumn("Employees", "bankAccountNumber", {
      type: Sequelize.STRING,
      allowNull: false,
    });
  },
};
