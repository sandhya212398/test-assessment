const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logging (disable during tests)
if (process.env.NODE_ENV !== "test") {
  app.use(morgan("dev"));
}

// Health Check Route
app.get("/", (req, res) => {
  res.json({ message: "Task Management API is running..." });
});

// Routes
app.use("/users", authRoutes);
app.use("/tasks", taskRoutes);

// Error Handling
app.use(notFound);
app.use(errorHandler);

module.exports = app;
