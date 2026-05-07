const authMiddleware = require("../middleware/authMiddleware");
const express = require("express");
const router = express.Router();
const Employee = require("../models/Employee");

// CREATE
router.post("/", authMiddleware, async (req, res) => {
  const emp = await Employee.create(req.body);
  res.json(emp);
});

// READ
router.get("/", authMiddleware, async (req, res) => {
  const emp = await Employee.find();
  res.json(emp);
});

// UPDATE
router.put("/:id", authMiddleware, async (req, res) => {
  const emp = await Employee.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(emp);
});

// DELETE
router.delete("/:id", authMiddleware, async (req, res) => {
  await Employee.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;