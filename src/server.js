const app = require("./app");
const { connectDB } = require("./config/db");
require("dotenv").config();

const PORT = process.env.PORT || 4000;

const startServer = async () => {
  try {
    await connectDB(); // Connect to PostgreSQL

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err.message);
    process.exit(1);
  }
};

startServer();
