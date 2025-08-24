import { useEffect, useState } from "react";
import API from "../api";

export default function Jobs({ user }) {
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState({ title: "", company: "", location: "", description: "", disabilities: [] });

  const disabilityOptions = ["vision","hearing","mobility","cognitive"];

  useEffect(() => {
    API.get("/jobs").then(({ data }) => setJobs(data)).catch(err => console.error(err));
  }, []);

  const toggle = (value) => {
    setForm(prev => prev.disabilities.includes(value) ? { ...prev, disabilities: prev.disabilities.filter(d=>d!==value) } : { ...prev, disabilities: [...prev.disabilities, value] });
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/jobs", form); // admin only route on backend
      
      setJobs(prev => [res.data, ...prev]);
      setForm({ title: "", company: "", location: "", description: "", disabilities: [] });
    } catch (err) {
      alert(err.response?.data?.message || "Cannot add job. Are you admin?");
    }
  };

  if (!user) return <div className="p-6 text-center">Please login to see jobs.</div>;

  const visible = user.role === "admin" ? jobs : jobs.filter(j => j.disabilities.includes(user.disability));

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Jobs</h1>

      {user.role === "admin" && (
        <form onSubmit={submit} className="bg-white p-4 rounded shadow mb-6">
          <h3 className="font-bold mb-2">Add Job</h3>
          <input required value={form.title} onChange={(e)=>setForm({...form,title:e.target.value})} placeholder="Title" className="w-full p-2 mb-2 border rounded"/>
          <input value={form.company} onChange={(e)=>setForm({...form,company:e.target.value})} placeholder="Company" className="w-full p-2 mb-2 border rounded"/>
          <input value={form.location} onChange={(e)=>setForm({...form,location:e.target.value})} placeholder="Location" className="w-full p-2 mb-2 border rounded"/>
          <textarea value={form.description} onChange={(e)=>setForm({...form,description:e.target.value})} placeholder="Description" className="w-full p-2 mb-2 border rounded"/>
          <div className="mb-2">
            <div className="font-medium">Eligible disabilities:</div>
            {disabilityOptions.map(d => (
              <label key={d} className="mr-4">
                <input type="checkbox" checked={form.disabilities.includes(d)} onChange={()=>toggle(d)} /> {d}
              </label>
            ))}
          </div>
          <button className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700">Add Job</button>
        </form>
      )}

      {/* 3-column grid, responsive */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {visible.length ? visible.map(job => (
          <a href={`/jobs/${job._id}`} key={job._id}  className="bg-white p-4 rounded shadow hover:shadow-lg transition">
            <h3 className="font-bold">{job.title} - <span className="text-sm font-normal">{job.company}</span></h3>
            <p className="text-gray-700 mt-2">{job.description}</p>
            <p className="text-sm text-gray-500 mt-2">Eligible: {job.disabilities.join(", ")}</p>
            <p className="text-blue-600 my-2 cursor-pointer">View</p>
          </a>
        )) : <p>No jobs found.</p>}
      </div>
    </div>
  );
}
