const express = require("express");
const User = require("../models/User");
const router = express.Router();

// CREATE
router.post("/create", async (req, res) => {
  const user = await User.create(req.body);
  res.json(user);
});

// READ
router.get("/", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

// UPDATE
router.put("/update/:id", async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, req.body);
  res.json(user);
});

// DELETE
router.delete("/delete/:id", async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User Deleted" });
});

module.exports = router;
