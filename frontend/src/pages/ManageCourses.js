import { useEffect, useState } from "react";
import axios from "axios";

function ManageJobs() {
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState({ title: "", company: "", location: "", description: "", eligibility: "", type: "Full-time" });

  // Fetch jobs
  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    const res = await axios.get("http://localhost:5000/api/jobs");
    setJobs(res.data);
  };

  // Add Job
  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/jobs", form);
    setForm({ title: "", company: "", location: "", description: "", eligibility: "", type: "Full-time" });
    fetchJobs();
  };

  // Delete Job
  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/jobs/${id}`);
    fetchJobs();
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Manage Jobs</h2>

      {/* Add Job Form */}
      <form onSubmit={handleSubmit} className="grid gap-2 mb-6">
        <input type="text" name="title" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="p-2 border rounded" />
        <input type="text" name="company" placeholder="Company" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="p-2 border rounded" />
        <input type="text" name="location" placeholder="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="p-2 border rounded" />
        <textarea name="description" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="p-2 border rounded" />
        <input type="text" name="eligibility" placeholder="Eligibility" value={form.eligibility} onChange={(e) => setForm({ ...form, eligibility: e.target.value })} className="p-2 border rounded" />
        <select name="type" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="p-2 border rounded">
          <option>Full-time</option>
          <option>Part-time</option>
          <option>Internship</option>
        </select>
        <button type="submit" className="bg-indigo-600 text-white p-2 rounded">Add Job</button>
      </form>

      {/* Jobs List */}
      <ul className="space-y-4">
        {jobs.map((job) => (
          <li key={job._id} className="p-4 border rounded shadow flex justify-between items-center">
            <div>
              <h3 className="font-bold">{job.title}</h3>
              <p className="text-sm">{job.company} - {job.location}</p>
            </div>
            <button onClick={() => handleDelete(job._id)} className="bg-red-500 text-white px-3 py-1 rounded">Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ManageJobs;
