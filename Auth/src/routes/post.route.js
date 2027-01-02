const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");

router.post("/create", (req, res) => {
  const token = req.cookies.token;
  if (!token) {
    res.status(401).send("Unauthorized");
  }
  console.log(req.body);
  console.log(req.cookies);
  res.send("Post created successfully");
});
module.exports = router;
