import { Link, useNavigate } from "react-router-dom";
import LOGO from "../icon.png"

export default function Navbar({ user, setUser }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  };

  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <img src={LOGO} alt="Logo" className="h-16 w-32 mr-2 object-cover"/>
      <div className="font-bold text-3xl">Career & Crew</div>
      <div className="space-x-4">
        {user ? (
          <>
            <Link className="text-lg"  to="/dashboard">Dashboard</Link>
            <Link className="text-lg" to="/jobs">Jobs</Link>
            <Link className="text-lg" to="/courses">Courses</Link>
            {user.role === "admin" && <Link to="/admin">Admin</Link>}
            <button onClick={handleLogout} className="ml-4 bg-red-500 px-3 py-1 rounded">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
