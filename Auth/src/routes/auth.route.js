const express = require("express");
const authController = require("../controllers/auth.controllers.js");
const router = express.Router();

router.post("/register", authController.registerUser);

module.exports = router;
