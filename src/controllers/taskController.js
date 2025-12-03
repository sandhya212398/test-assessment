const { validationResult } = require("express-validator");
const Task = require("../models/task");

// -----------------------------------------------------
// CREATE TASK
// -----------------------------------------------------
exports.createTask = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { title, description, priority, status } = req.body;

  try {
    const task = await Task.create({
      title,
      description,
      priority,
      status,
      userId: req.user.id,
    });

    res.status(201).json(task);
  } catch (error) {
    console.error("Create Task Error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

// -----------------------------------------------------
// GET ALL TASKS (Filtering + Sorting + Pagination)
// -----------------------------------------------------
exports.getTasks = async (req, res) => {
  try {
    const {
      status,
      priority,
      sortBy = "createdAt",
      sortOrder = "DESC",
      page = 1,
      limit = 10,
    } = req.query;

    const where = { userId: req.user.id };

    if (status) where.status = status;
    if (priority) where.priority = priority;

    const offset = (page - 1) * limit;

    const tasks = await Task.findAndCountAll({
      where,
      order: [[sortBy, sortOrder.toUpperCase()]],
      limit: parseInt(limit),
      offset: parseInt(offset),
    });

    res.json({
      total: tasks.count,
      page: parseInt(page),
      limit: parseInt(limit),
      data: tasks.rows,
    });
  } catch (error) {
    console.error("Get Tasks Error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

// -----------------------------------------------------
// GET SINGLE TASK
// -----------------------------------------------------
exports.getTaskById = async (req, res) => {
  try {
    const task = await Task.findOne({
      where: { id: req.params.id, userId: req.user.id },
    });

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json(task);
  } catch (error) {
    console.error("Get Task Error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

// -----------------------------------------------------
// UPDATE TASK
// -----------------------------------------------------
exports.updateTask = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const task = await Task.findOne({
      where: { id: req.params.id, userId: req.user.id },
    });

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    const { title, description, priority, status } = req.body;

    await task.update({
      title: title ?? task.title,
      description: description ?? task.description,
      priority: priority ?? task.priority,
      status: status ?? task.status,
    });

    res.json(task);
  } catch (error) {
    console.error("Update Task Error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

// -----------------------------------------------------
// DELETE TASK
// -----------------------------------------------------
exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findOne({
      where: { id: req.params.id, userId: req.user.id },
    });

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    await task.destroy();

    res.status(204).send();
  } catch (error) {
    console.error("Delete Task Error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

