import React, { useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";

const Dashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState(() => {
    // Set default active tab based on current route
    if (location.pathname.includes("add-job")) return "add-job";
    if (location.pathname.includes("manage-jobs")) return "manage-jobs";
    if (location.pathname.includes("view-applications"))
      return "view-applications";
     
  });

  const handleTabClick = (tab) => {
    setActiveTab(tab);
    navigate(`/dashboard/${tab}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="flex h-screen">
        {/* Left Sidebar */}
        <div className="w-64 bg-white shadow-lg">
          <div className="p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">
              Dashboard
            </h2>

            {/* Navigation Menu */}
            <nav className="space-y-2">
              <button
                onClick={() => handleTabClick("manage-jobs")}
                className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${
                  activeTab === "manage-jobs"
                    ? "bg-blue-100 text-blue-600"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                <svg
                  className="w-5 h-5 mr-3"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                </svg>
                Manage Jobs
              </button>

              <button
                onClick={() => handleTabClick("add-job")}
                className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${
                  activeTab === "add-job"
                    ? "bg-blue-100 text-blue-600"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                <svg
                  className="w-5 h-5 mr-3"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
                    clipRule="evenodd"
                  />
                </svg>
                Add Job
              </button>

              <button
                onClick={() => handleTabClick("view-applications")}
                className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${
                  activeTab === "view-applications"
                    ? "bg-blue-100 text-blue-600"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                <svg
                  className="w-5 h-5 mr-3"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
                </svg>
                View Applications
              </button>
            </nav>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col">
          {/* Content Area */}
          <div className="flex-1 p-6">
            <Outlet context={{ setActiveTab, activeTab }} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
