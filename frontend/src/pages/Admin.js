import { useEffect, useState } from "react";
import API from "../api";

export default function AdminPage() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    API.get("/user/profile")
      .then(({ data }) => setUser(data))
      .catch(() => setUser(null));
  }, []);

  if (!user)
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <p className="text-gray-600 text-lg animate-pulse">Loading profile...</p>
      </div>
    );

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-[420px] text-center">
        {/* Avatar */}
        <img
          src={`https://ui-avatars.com/api/?name=${user.name}&background=random&size=128`}
          alt="avatar"
          className="w-28 h-28 rounded-full mx-auto border-4 border-white shadow-lg mb-4"
        />

        {/* Welcome message */}
        <h2 className="text-3xl font-bold text-gray-800 mb-1">
          Welcome, {user.name}! 🎉
        </h2>
        <p className="text-gray-500 mb-6">Here’s your profile overview</p>

        {/* Info cards */}
        <div className="grid grid-cols-1 gap-4 text-left">
          <div className="p-4 bg-gray-50 rounded-xl shadow-sm hover:shadow-md transition">
            <p className="text-sm text-gray-500">Email</p>
            <p className="text-lg font-medium text-gray-800">{user.email}</p>
          </div>

          <div className="p-4 bg-gray-50 rounded-xl shadow-sm hover:shadow-md transition">
            <p className="text-sm text-gray-500">Disability</p>
            <p className="text-lg font-medium text-gray-800">
              {user.disability || "Not specified"}
            </p>
          </div>

          <div className="p-4 bg-gray-50 rounded-xl shadow-sm hover:shadow-md transition">
            <p className="text-sm text-gray-500">Role</p>
            <p className="text-lg font-medium text-gray-800">
              {user.role || "User"}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 text-sm text-gray-400">
          Last login: {new Date().toLocaleDateString()}
        </div>
      </div>
    </div>
  );
}
