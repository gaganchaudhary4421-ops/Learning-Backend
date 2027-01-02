const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");

router.post("/create", (req, res) => {
  const token = req.cookies.token;
  if (!token) {
    res.status(401).send("Unauthorized");
  }
  try{
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await userModel.findOne({ 
    _id: decoded.id 
    });
    console.log(user);
    
  }
  console.log(req.body);
  console.log(req.cookies);
  res.send("Post created successfully");
});
module.exports = router;
