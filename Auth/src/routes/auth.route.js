const express = require("express");
const authController = require("../controllers/auth.controllers.js");
const router = express.Router();

router.post("/register", authController.registerUser);
router.get("/test", (req, res) => {
  console.log("cookie", req.cookies);
});
module.exports = router;
