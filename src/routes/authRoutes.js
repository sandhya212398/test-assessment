const express = require("express");
const router = express.Router();

const { register, login } = require("../controllers/authController");
const {
  registerValidation,
  loginValidation,
} = require("../validation/authValidation");

// Register User
// POST /users/register
router.post("/register", registerValidation, register);

// Login User
// POST /users/login
router.post("/login", loginValidation, login);

module.exports = router;

