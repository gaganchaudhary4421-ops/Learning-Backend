const express = require("express");
const authRoutes = require("./routes/auth.route.js");

const app = express();

app.use("/api/auth/routes", authRoutes);

module.exports = app;
