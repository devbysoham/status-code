const express = require("express");
const Job = require("../models/Job");
const { protect, adminOnly } = require("../middleware/authMiddleware");
const router = express.Router();

// GET all jobs
router.get("/", async (req, res) => {
  const jobs = await Job.find().sort({ createdAt: -1 });
  res.json(jobs);
});
router.get("/:id", async (req, res) => {
  const jobs = await Job.findById(req.params.id);
  res.json(jobs);
});

// POST create job (admin)
router.post("/", protect, adminOnly, async (req, res) => {
  const created = await Job.create(req.body);
  res.status(201).json(created);
});

// PUT update job (admin)
router.put("/:id", protect, adminOnly, async (req, res) => {
  const updated = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

// DELETE job (admin)
router.delete("/:id", protect, adminOnly, async (req, res) => {
  await Job.findByIdAndDelete(req.params.id);
  res.json({ message: "Job deleted" });
});

module.exports = router;
