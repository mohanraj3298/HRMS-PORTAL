"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.removeColumn("Tasks", "sprintId");
  },

  async down(queryInterface, Sequelize) {},
};
