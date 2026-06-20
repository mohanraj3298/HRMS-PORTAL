import db from "../common/mssql";

// Increase Jest's default timeout to handle long-running tests
jest.setTimeout(120000);

beforeAll(async () => {
  try {
    await db.sequelize.authenticate();
    await db.sequelize.sync();
    console.log("Connected to the database");
  } catch (err) {
    console.error("Error connecting to the database:", err);
    throw err;
  }
});

afterAll(async () => {
  try {
    await db.sequelize.close();
    console.log("After all - Disconnected from the database");
  } catch (error) {
    console.error("Error:", error);
  }
});
