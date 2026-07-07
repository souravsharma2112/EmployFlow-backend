// server.js

require("dotenv").config();

const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const firmRoutes = require("./routes/firmRoutes");
const employeeRoutes = require("./routes/employeeRoutes");

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api/auth", authRoutes);

app.use("/api/firm", firmRoutes);

app.use("/api/employee", employeeRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found.",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(` Server Running on Port ${PORT}`);
});
