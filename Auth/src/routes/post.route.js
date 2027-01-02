const express = require("express");
const router = express.Router();
router.post("/create", (req, res) => {
  console.log(req.body);
  console.log(req.cookies);
});
module.exports = router;
