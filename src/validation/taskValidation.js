
const { body } = require("express-validator");

exports.createTaskValidation = [
  body("title")
    .notEmpty()
    .withMessage("Title is required"),

  body("priority")
    .optional()
    .isIn(["Low", "Medium", "High"])
    .withMessage("Priority must be Low, Medium, or High"),

  body("status")
    .optional()
    .isIn(["Pending", "In Progress", "Done"])
    .withMessage("Status must be Pending, In Progress, or Done")
];

exports.updateTaskValidation = [
  body("title")
    .optional()
    .notEmpty()
    .withMessage("Title cannot be empty"),

  body("priority")
    .optional()
    .isIn(["Low", "Medium", "High"])
    .withMessage("Priority must be Low, Medium, or High"),

  body("status")
    .optional()
    .isIn(["Pending", "In Progress", "Done"])
    .withMessage("Status must be Pending, In Progress, or Done")
];

