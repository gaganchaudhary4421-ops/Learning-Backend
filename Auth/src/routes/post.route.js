const express = require("express");
const router = express.Router();
router.post("/create", (req, res) => {
  const token = req.cookies.token;
  console.log(req.body);
  console.log(req.cookies);
  res.send("Post created successfully");
});
module.exports = router;
