import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  // Sample data - replace with actual API data
  const stats = {
    totalApplications: 12,
    pendingApplications: 5,
    acceptedApplications: 4,
    rejectedApplications: 3,
    savedJobs: 8
  };

  const recentApplications = [
    {
      id: 1,
      jobTitle: "Software Developer",
      company: "Tech Solutions Inc.",
      status: "Pending",
      appliedDate: "2025-08-20"
    },
    {
      id: 2,
      jobTitle: "Data Entry Specialist",
      company: "Global Services Ltd.",
      status: "Accepted",
      appliedDate: "2025-08-18"
    },
    {
      id: 3,
      jobTitle: "Customer Support",
      company: "Care Connect",
      status: "Rejected",
      appliedDate: "2025-08-15"
    }
  ];

  const recommendedJobs = [
    {
      id: 1,
      title: "Web Developer",
      company: "Digital Creations",
      location: "Remote",
      type: "Full-time"
    },
    {
      id: 2,
      title: "Content Writer",
      company: "Media Plus",
      location: "Mumbai",
      type: "Part-time"
    },
    {
      id: 3,
      title: "Graphic Designer",
      company: "Creative Studio",
      location: "Bangalore",
      type: "Contract"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Welcome back, User!</h1>
        <p className="text-gray-600 mt-2">Here's an overview of your job search journey</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-100 rounded-lg">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <span className="text-3xl font-bold text-gray-800">{stats.totalApplications}</span>
          </div>
          <h3 className="text-gray-600 text-sm">Total Applications</h3>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span className="text-3xl font-bold text-gray-800">{stats.pendingApplications}</span>
          </div>
          <h3 className="text-gray-600 text-sm">Pending Applications</h3>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-green-100 rounded-lg">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span className="text-3xl font-bold text-gray-800">{stats.acceptedApplications}</span>
          </div>
          <h3 className="text-gray-600 text-sm">Accepted Applications</h3>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-purple-100 rounded-lg">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
            </div>
            <span className="text-3xl font-bold text-gray-800">{stats.savedJobs}</span>
          </div>
          <h3 className="text-gray-600 text-sm">Saved Jobs</h3>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Applications */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Recent Applications</h2>
            <div className="space-y-4">
              {recentApplications.map(app => (
                <div key={app.id} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors duration-150">
                  <div>
                    <h3 className="font-medium text-gray-800">{app.jobTitle}</h3>
                    <p className="text-sm text-gray-600">{app.company}</p>
                    <p className="text-xs text-gray-500">Applied on {app.appliedDate}</p>
                  </div>
                  <div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium
                      ${app.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : 
                        app.status === 'Accepted' ? 'bg-green-100 text-green-800' : 
                        'bg-red-100 text-red-800'}`}>
                      {app.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <button className="mt-4 text-blue-600 hover:text-blue-700 text-sm font-medium">
              View All Applications →
            </button>
          </div>
        </div>

        {/* Recommended Jobs */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Recommended Jobs</h2>
            <div className="space-y-4">
              {recommendedJobs.map(job => (
                <Link key={job.id} to={`/jobs/${job.id}`} className="block">
                  <div className="p-4 hover:bg-gray-50 rounded-lg transition-colors duration-150">
                    <h3 className="font-medium text-gray-800">{job.title}</h3>
                    <p className="text-sm text-gray-600">{job.company}</p>
                    <div className="flex items-center mt-2 space-x-2">
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                        {job.location}
                      </span>
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                        {job.type}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            <button className="mt-4 text-blue-600 hover:text-blue-700 text-sm font-medium">
              View More Jobs →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
