const express = require("express");
const authController = require("../controllers/auth.controllers.js");
const router = express.Router();

router.post("/register", authController.registerUser);
router.get("/test", (req, res) => {
  console.log("cookie", req.cookies);
  req.json({
    message: "test route",
    cookies: req.cookies,
  });
});
module.exports = router;
