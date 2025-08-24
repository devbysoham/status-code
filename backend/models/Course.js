const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  provider: String,
  skills_required: [String],
  disability_support: [String], // e.g., ["vision","hearing"]
  link: String,
  stipend: String,
  duration: String,
  qualification: String,
  location: String,
  phone: String,
  email: String,
  
}, { timestamps: true });

module.exports = mongoose.model("Course", courseSchema);
