const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// import routes
const employeeRoutes = require("./routes/employeeRoutes");
const authRoutes = require("./routes/authRoutes"); // ✅ ADD THIS

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// connect MongoDB
mongoose
  .connect("mongodb://127.0.0.1:27017/erp")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// test route
app.get("/", (req, res) => {
  res.send("API Running");
});

// routes
app.use("/employees", employeeRoutes);
app.use("/auth", authRoutes); // ✅ ADD THIS

// start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});