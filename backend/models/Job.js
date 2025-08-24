const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: { type: String, required: true },
  location: { type: String, default: "Remote" },
  description: String,
  disabilities: { type: [String], default: [] }, // e.g., ["vision","hearing"]
  type: { type: String, enum: ["Full-time","Part-time","Internship","Contract","Remote"], default: "Remote" },
  apply_link: String
}, { timestamps: true });

module.exports = mongoose.model("Job", jobSchema);
