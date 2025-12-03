
const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST || "localhost",
    dialect: "postgres",
    logging: false, // Disable SQL logs for cleaner output
  }
);

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ PostgreSQL Connected Successfully");

    // Sync all models with database
    await sequelize.sync({ alter: false });
    console.log("✅ All Models Synced");
  } catch (error) {
    console.error("❌ Unable to connect to DB:", error.message);
    process.exit(1);
  }
};

module.exports = { sequelize, connectDB };

