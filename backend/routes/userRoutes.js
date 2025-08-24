const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const User = require("../models/User");
const router = express.Router();

// GET /api/user/profile
router.get("/profile", protect, async (req, res) => {
  res.json(req.user);
});

// PUT /api/user/profile - update basic fields
router.put("/profile", protect, async (req, res) => {
  const { name, disability } = req.body;
  const updates = {};
  if (name) updates.name = name;
  if (disability) updates.disability = disability;

  const updated = await User.findByIdAndUpdate(req.user._id, updates, { new: true }).select("-password");
  res.json(updated);
});

module.exports = router;
