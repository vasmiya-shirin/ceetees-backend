const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser,
  getUsers
} = require("../controllers/userController");

// Register
router.post("/register", registerUser);

// Login
router.post("/login", loginUser);

// Get all users
router.get("/", getUsers);

module.exports = router;