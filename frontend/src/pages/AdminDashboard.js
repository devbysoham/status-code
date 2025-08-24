import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("userInfo"));
    if (!user || !user.isAdmin) {
      navigate("/login"); // redirect if not admin
    }
  }, [navigate]);

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-white rounded-xl shadow-lg">
      <h1 className="text-3xl font-bold mb-6 text-center">Admin Dashboard</h1>
      {/* links to manage jobs/courses */}
    </div>
  );
}

export default AdminDashboard;
