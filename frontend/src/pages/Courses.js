import { useEffect, useState } from "react";
import API from "../api";

// Function to generate a unique ID
const generateUniqueId = () => {
  const timestamp = Date.now().toString(36); // Convert timestamp to base36
  const randomStr = Math.random().toString(36).substring(2, 7); // 5 random chars
  return `${timestamp}-${randomStr}`;
};

export default function Courses({ user }) {
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState({
    title: "",
    provider: "",
    description: "",
    disability_support: [],
    uniqueId: generateUniqueId(),
    stipend:"",
    duration:"",
    qualification:"",
    location:"",
    phone:"",
    email:"",
  });

  const disabilityOptions = ["vision", "hearing", "mobility", "cognitive"];

  // Fetch courses
  useEffect(() => {
    API.get("/courses")
      .then(({ data }) => {setCourses(data);console.log(data);
      })
      .catch(err => console.error(err));

      // console.log(courses);
      
  }, []);

  // Toggle disability checkboxes
  const toggle = (value) => {
    setForm(prev => prev.disability_support.includes(value)
      ? { ...prev, disability_support: prev.disability_support.filter(d => d !== value) }
      : { ...prev, disability_support: [...prev.disability_support, value] }
    );
  };


  // Submit new course (admin only)
  const submit = async (e) => {
    e.preventDefault();
    if(!form.title.trim() || !form.provider.trim() || !form.uniqueId.trim() || !form.description.trim() || !form.disability_support.length) {
      alert("All fields are required");
      return;
    }
    try {
      const res = await API.post("/courses", form);
      setCourses(prev => [res.data, ...prev]);
      setForm({ 
        title: "", 
        provider: "", 
        description: "", 
        disability_support: [],
        uniqueId: generateUniqueId() // Generate new ID for next course
        ,stipend:"",duration:"",qualification:"",location:"",phone:"",email:""
      });
    } catch (err) {
      alert(err.response?.data?.message || "Cannot add course. Are you admin?");
    }
  };

  // Delete course (admin only)
  const   handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this course?")) return;
    try {
      await API.delete(`/courses/${id}`);
      setCourses(prev => prev.filter(c => c._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || "Cannot delete course. Are you admin?");
    }
  };

  if (!user) return <div className="p-6 text-center">Please login to see courses.</div>;

  // Filter courses for non-admin users
  const visible = user.role === "admin"
    ? courses
    : courses.filter(c => c.disability_support?.includes(user.disability));

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Courses</h1>

      {/* Admin course form */}
      {user.role === "admin" && (
        <form onSubmit={submit} className="bg-white p-4 rounded shadow mb-6">
          <h3 className="font-bold mb-2">Add Course</h3>
          <input
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Course Title"
            className="w-full p-2 mb-2 border rounded"
          />
          <input
            value={form.provider}
            onChange={(e) => setForm({ ...form, provider: e.target.value })}
            placeholder="Provider"
            className="w-full p-2 mb-2 border rounded"
          />
          <input
            value={form.stipend}
            onChange={(e) => setForm({ ...form, stipend: e.target.value })}
            placeholder="Stipend"
            className="w-full p-2 mb-2 border rounded"
          />
          <input
            value={form.duration}
            onChange={(e) => setForm({ ...form, duration: e.target.value })}
            placeholder="Duration"
            className="w-full p-2 mb-2 border rounded"
          />
          <input
            value={form.qualification}
            onChange={(e) => setForm({ ...form, qualification: e.target.value })}
            placeholder="qualification"
            className="w-full p-2 mb-2 border rounded"
          />
          <input
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            placeholder="Location"
            className="w-full p-2 mb-2 border rounded"
          />
          <input
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="Phone"
            className="w-full p-2 mb-2 border rounded"
          />
          <input
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="Email"
            className="w-full p-2 mb-2 border rounded"
          />
          
          {/* <input
            value={form.provider}
            onChange={(e) => setForm({ ...form, provider: e.target.value })}
            placeholder="Provider"
            className="w-full p-2 mb-2 border rounded"
          /> */}
          <textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Description"
            className="w-full p-2 mb-2 border rounded"
          />
          <div className="mb-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Course ID</label>
            <input
              type="text"
              value={form.uniqueId}
              readOnly
              className="w-full p-2 bg-gray-50 border rounded font-mono text-gray-600"
              onClick={e => e.target.select()}
            />
          </div>
          <div className="mb-2">
            <div className="font-medium">Supported Disabilities:</div>
            {disabilityOptions.map(d => (
              <label key={d} className="mr-4">
                <input
                  type="checkbox"
                  checked={form.disability_support.includes(d)}
                  onChange={() => toggle(d)}
                /> {d}
              </label>
            ))}
          </div>
          <button className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700">Add Course</button>
        </form>
      )}

      {/* Courses grid */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {visible.length ? visible.map(c => (
          <div key={c._id} className="bg-white p-4 rounded shadow hover:shadow-lg transition relative">
            <h3 className="font-bold">{c.title} - <span className="text-sm font-normal">{c.provider}</span></h3>
            <p className="text-gray-700 mt-2">{c.description}</p>
            <p className="text-sm text-gray-500 mt-2">Supports: {c.disability_support?.join(", ")}</p>
            <div className="mt-2">
              {/* <p className="text-xs text-gray-500 mb-1">Course ID:</p> */}
              <div className="flex items-center gap-2">
                {/* <input
                  type="text"
                  value={c.uniqueId || c._id}
                  readOnly
                  className="text-sm bg-gray-50 border rounded px-2 py-1 flex-grow font-mono"
                  onClick={e => e.target.select()}
                /> */}
                {c._id && (
                  <a 
                    className="text-blue-600 inline-flex items-center hover:text-blue-700" 
                    href={"/courses/"  + c._id} 
                    target="_blank" 
                    rel="noreferrer"
                  >
                    <span>View</span>
                  </a>
                )}
              </div>
            </div>
            {/* Delete button for admin */}
            {user.role === "admin" && (
              <button
                className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 text-xs"
                onClick={() => handleDelete(c._id)}
                title="Delete Course"
              >
                Delete
              </button>
            )}
          </div>
        )) : <p>No courses found.</p>}
      </div>
    </div>
  );
}
