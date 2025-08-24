const User = require("../models/User");
const Course = require("../models/Course");
const Job = require("../models/Job");

exports.getProfile = async (req, res) => {
  res.json(req.user);
};

exports.updateProfile = async (req, res) => {
  const { name, disability, skills, interests } = req.body;
  const updates = {};
  if (name) updates.name = name;
  if (disability) updates.disability = disability;
  if (skills) updates.skills = skills;
  if (interests) updates.interests = interests;

  const updated = await User.findByIdAndUpdate(req.user._id, updates, { new: true }).select("-password");
  res.json(updated);
};

// simple recommendations by disability + skills overlap
exports.getRecommendations = async (req, res) => {
  const { disability, skills = [] } = req.user;
  const userSkills = skills.map(s => s.toLowerCase());

  const courses = await Course.find({
    disability_support: { $in: [disability] }
  })
    .limit(10)
    .lean();

  const jobs = await Job.find({
    disability_support: { $in: [disability] }
  })
    .limit(10)
    .lean();

  // Score by skills overlap
  const score = (reqs) =>
    reqs.filter(r => userSkills.includes(String(r).toLowerCase())).length;

  const rankedCourses = courses
    .map(c => ({ ...c, score: score(c.skills_required || []) }))
    .sort((a, b) => b.score - a.score);

  const rankedJobs = jobs
    .map(j => ({ ...j, score: score(j.requirements || []) }))
    .sort((a, b) => b.score - a.score);

  res.json({ courses: rankedCourses, jobs: rankedJobs });
};
