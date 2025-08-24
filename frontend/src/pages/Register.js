import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

export default function Register({ setUser }) {
  const [form, setForm] = useState({ name: "", email: "", password: "", disability: "" });
  const navigate = useNavigate();

  const handleChange = (e) => setForm({...form, [e.target.name]: e.target.value});

  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await API.post("/auth/register", form);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      setUser(data.user);
      navigate("/dashboard");
    } catch (err) {
      console.log(err);
      
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form onSubmit={submit} className="bg-white p-6 rounded shadow-md w-96">
        <h2 className="text-xl font-bold mb-4">Register</h2>
        <input name="name" className="w-full p-2 mb-3 border rounded" placeholder="Name" required onChange={handleChange} />
        <input name="email" className="w-full p-2 mb-3 border rounded" placeholder="Email" required onChange={handleChange} />
        <input name="password" type="password" className="w-full p-2 mb-3 border rounded" placeholder="Password" required onChange={handleChange} />
        <input name="disability" className="w-full p-2 mb-3 border rounded" placeholder="Disability (e.g., vision)" onChange={handleChange} />
        <button className="w-full bg-blue-600 text-white p-2 rounded">Register</button>
      </form>
    </div>
  );
}
