const express = require("express");
const authRoutes = require("./routes/auth.route.js");

const app = express();

app.use("/api/auth/register", authRoutes);

module.exports = app;
