const express = require("express");
const router = express.Router();

const auth = require("../middleware/authmiddleware");

const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");

const {
  createTaskValidation,
  updateTaskValidation,
} = require("../validation/taskValidation");

// Apply auth middleware to ALL task routes
router.use(auth);

// Create a new task
// POST /tasks
router.post("/", createTaskValidation, createTask);

// Get all tasks with filtering, sorting & pagination
// GET /tasks
router.get("/", getTasks);

// Get a single task
// GET /tasks/:id
router.get("/:id", getTaskById);

// Update a task
// PUT /tasks/:id
router.put("/:id", updateTaskValidation, updateTask);

// Delete a task
// DELETE /tasks/:id
router.delete("/:id", deleteTask);

module.exports = router;

