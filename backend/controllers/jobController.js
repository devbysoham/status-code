const Job = require("../models/Job");
const pick = require("../utils/pick");

// GET /api/jobs?search=&disability=vision&location=Remote&type=Internship&min=0&max=0&page=1&limit=12
exports.getJobs = async (req, res) => {
  const { search = "", disability, location, type, min, max, page = 1, limit = 12 } = req.query;

  const q = {};
  if (search) {
    q.$or = [
      { title: { $regex: search, $options: "i" } },
      { company: { $regex: search, $options: "i" } },
      { location: { $regex: search, $options: "i" } }
    ];
  }
  if (disability) q.disability_support = { $in: [disability] };
  if (location) q.location = new RegExp(location, "i");
  if (type) q.type = type;
  if (min || max) {
    q.$and = [];
    if (min) q.$and.push({ salary_min: { $gte: Number(min) } });
    if (max) q.$and.push({ salary_max: { $lte: Number(max) } });
    if (!q.$and.length) delete q.$and;
  }

  const skip = (Number(page) - 1) * Number(limit);

  const [items, total] = await Promise.all([
    Job.find(q).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
    Job.countDocuments(q)
  ]);

  res.json({ items, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
};

exports.getJob = async (req, res) => {
  const item = await Job.findById(req.params.id);
  if (!item) return res.status(404).json({ message: "Job not found" });
  res.json(item);
};

exports.createJob = async (req, res) => {
  const body = pick(req.body, ["title","company","requirements","disability_support","location","type","apply_link","salary_min","salary_max"]);
  const created = await Job.create(body);
  res.status(201).json(created);
};

exports.updateJob = async (req, res) => {
  const body = pick(req.body, ["title","company","requirements","disability_support","location","type","apply_link","salary_min","salary_max"]);
  const updated = await Job.findByIdAndUpdate(req.params.id, body, { new: true });
  if (!updated) return res.status(404).json({ message: "Job not found" });
  res.json(updated);
};

exports.deleteJob = async (req, res) => {
  const deleted = await Job.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ message: "Job not found" });
  res.json({ message: "Job deleted" });
};
