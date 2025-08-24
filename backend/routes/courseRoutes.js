const express = require("express");
const Course = require("../models/Course");
const { protect, adminOnly } = require("../middleware/authMiddleware");
const router = express.Router();

// GET all courses (public)
router.get("/", async (req, res) => {
  const courses = await Course.find().sort({ createdAt: -1 });
  res.json(courses);
});

// GET single course by ID (public)
router.get("/:id", async (req, res) => {
  // console.log("hiii");
  
  // console.log(req.params.id);
  
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }
    res.json(course);
  } catch (error) {
    res.status(400).json({ message: "Invalid course ID" });
  }
});

// POST create course (admin)
router.post("/", protect, adminOnly, async (req, res) => {
  const body = req.body;
  
  const created = await Course.create(body);
  res.status(201).json(created);
});

// PUT update course (admin)
router.put("/:uniqueId", protect, adminOnly, async (req, res) => {
  try {
    const updated = await Course.findOneAndUpdate(
      { uniqueId: req.params.uniqueId },
      req.body,
      { new: true }
    );
    if (!updated) {
      return res.status(404).json({ message: "Course not found" });
    }
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: "Failed to update course" });
  }
});

// DELETE (admin)
router.delete("/:id", protect, adminOnly, async (req, res) => {
  await Course.findByIdAndDelete(req.params.id);
  res.json({ message: "Course deleted" });
});

module.exports = router;
