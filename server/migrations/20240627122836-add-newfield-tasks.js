"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn("Tasks", "sprintId", {
      type: Sequelize.STRING,
      allowNull: true,
    });

    await queryInterface.addConstraint("Tasks", {
      fields: ["sprintId"],
      type: "foreign key",
      name: "Tasks_sprintId_FK",
      references: {
        table: "Sprints",
        field: "sprintId",
      },
      onDelete: "NO ACTION",
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeConstraint("Tasks", "Tasks_sprintId_FK");

    await queryInterface.removeColumn("Tasks", "sprintId");
  },
};
