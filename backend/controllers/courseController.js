const Course = require("../models/Course");
const pick = require("../utils/pick");

// GET /api/courses?search=&disability=vision&limit=10&page=1
exports.getCourses = async (req, res) => {
  const { search = "", disability, page = 1, limit = 12, category } = req.query;
  const q = {};

  if (search) {
    q.$or = [
      { title: { $regex: search, $options: "i" } },
      { description: { $regex: search, $options: "i" } },
      { provider: { $regex: search, $options: "i" } }
    ];
  }
  if (disability) q.disability_support = { $in: [disability] };
  if (category) q.category = category;

  const skip = (Number(page) - 1) * Number(limit);

  const [items, total] = await Promise.all([
    Course.find(q).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
    Course.countDocuments(q)
  ]);

  res.json({ items, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
};

exports.getCourse = async (req, res) => {
  const item = await Course.findById(req.params.id);
  if (!item) return res.status(404).json({ message: "Course not found" });
  res.json(item);
};

exports.createCourse = async (req, res) => {
  const body = pick(req.body, ["title","description","provider","skills_required","disability_support","category","link"]);
  const created = await Course.create(body);
  res.status(201).json(created);
};

exports.updateCourse = async (req, res) => {
  const body = pick(req.body, ["title","description","provider","skills_required","disability_support","category","link"]);
  const updated = await Course.findByIdAndUpdate(req.params.id, body, { new: true });
  if (!updated) return res.status(404).json({ message: "Course not found" });
  res.json(updated);
};

exports.deleteCourse = async (req, res) => {
  const deleted = await Course.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ message: "Course not found" });
  res.json({ message: "Course deleted" });
};
