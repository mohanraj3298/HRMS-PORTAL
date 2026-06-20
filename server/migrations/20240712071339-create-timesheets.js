"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("TimeSheets", {
      timeSheetId: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      taskId: {
        type: Sequelize.STRING,
        allowNull: true,
        references: {
          model: "Tasks",
          key: "taskId",
        },
        onDelete: "NO ACTION",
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
      sunday: {
        type: Sequelize.FLOAT,
        allowNull: true,
      },
      monday: {
        type: Sequelize.FLOAT,
        allowNull: true,
      },
      tuesday: {
        type: Sequelize.FLOAT,
        allowNull: true,
      },
      wednesday: {
        type: Sequelize.FLOAT,
        allowNull: true,
      },
      thursday: {
        type: Sequelize.FLOAT,
        allowNull: true,
      },
      friday: {
        type: Sequelize.FLOAT,
        allowNull: true,
      },
      saturday: {
        type: Sequelize.FLOAT,
        allowNull: true,
      },
      status: {
        type: Sequelize.STRING,
        defaultValue: "Open",
      },
      notes: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      comments: {
        type: Sequelize.TEXT,
        allowNull: true,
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
    await queryInterface.dropTable("TimeSheets");
  },
};
