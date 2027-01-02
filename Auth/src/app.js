const express = require("express");
const authRoutes = require("./routes/auth.route.js");
const postRoutes = require("./routes/post.route.js");
const cookieParser = require("cookie-parser");
const app = express();

app.use(express.json());
app.use(cookieParser());
app.use("/api/post", postRoutes);

app.use("/api/auth", authRoutes);

module.exports = app;
