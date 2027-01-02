const express = require("express");
const router = express.Router();
router.post("/create", (req, res) => {
  console.log(req.body);
  console.log(req.cookies);
  res.status(200).json({ message: "Post created successfully" });
});
module.exports = router;
