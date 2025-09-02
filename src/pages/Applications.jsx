import React, { useContext, useState, useEffect } from "react";
import { AppContext } from "../context/AppContext";
import Navbar from "../components/Navbar";
import { assets, jobsApplied } from "../assets/assets";
import Footer from "../components/Footer";
import { applicationAPI, userAPI } from "../utils/api";
import { useUser } from "@clerk/clerk-react";

const statusStyles = {
  Pending: "bg-blue-100 text-blue-700",
  Accepted: "bg-green-100 text-green-700",
  Rejected: "bg-red-100 text-red-700",
};

const Applications = () => {
  const { jobs } = useContext(AppContext);
  const [edit, setEdit] = useState(false);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { user } = useUser();

  useEffect(() => {
    if (user) {
      fetchUserApplications();
    }
  }, [user]);

  const fetchUserApplications = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await applicationAPI.getUserApplications(user.id);
      setApplications(data.applications || data);
    } catch (error) {
      console.error('Failed to fetch applications:', error);
      setError('Failed to load applications. Using sample data.');
      // Fallback to mock data
      setApplications(jobsApplied);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="w-[90%] md:w-[85%] mx-auto py-10">
        {/* Error State */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-red-600">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Resume Section */}

        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Your Resume
          </h2>
          {edit ? (
            <div className="flex items-center gap-3">
              {/* Select Resume label */}
              <span className="px-3 py-1 text-xs font-medium bg-blue-100 text-blue-700 rounded-md">
                Select Resume
              </span>
              {/* Upload Button */}
              <label
                htmlFor="resumeUpload"
                className="flex items-center justify-center cursor-pointer bg-gradient-to-r from-blue-500 to-blue-700 shadow-md border border-blue-300 rounded-full px-3 py-1.5 text-white font-semibold text-xs transition-all duration-200 hover:from-blue-600 hover:to-blue-800 hover:shadow-lg hover:border-blue-400 min-w-[120px] max-w-[150px]"
                style={{ minHeight: "36px" }}
              >
                <svg
                  viewBox="0 0 24 24"
                  height="18"
                  width="18"
                  className="mr-2 drop-shadow-sm"
                  fill="currentColor"
                >
                  <path d="M0 0h24v24H0V0z" fill="none"></path>
                  <path
                    d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM14 13v4h-4v-4H7l4.65-4.65c.2-.2.51-.2.71 0L17 13h-3z"
                    fill="#fff"
                  ></path>
                </svg>
                <span className="truncate">Upload Resume</span>
                <input
                  id="resumeUpload"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      console.log("Selected file:", file.name);
                    }
                  }}
                />
              </label>
              {/* Save Button */}
              <button
                onClick={() => setEdit(false)}
                className="px-3 py-1 text-xs font-medium bg-blue-100 text-blue-700 rounded-md border border-blue-200 hover:bg-blue-200 transition"
              >
                Save
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <button className="px-3 py-1 text-xs font-medium bg-blue-100 text-blue-700 rounded-md">
                Resume
              </button>
              <button
                onClick={(e) => setEdit(!edit)}
                className="px-3 py-1 text-xs font-medium border border-gray-300 rounded-md hover:bg-gray-100 transition"
              >
                Edit
              </button>
            </div>
          )}
        </div>

        {/* Table Section */}
        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Jobs Applied
          </h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200 shadow">
            <table className="min-w-full text-sm text-left">
              <thead className="bg-gray-50 text-gray-700">
                <tr>
                  <th className="px-6 py-3 font-medium">Company</th>
                  <th className="px-6 py-3 font-medium">Job Title</th>
                  <th className="px-6 py-3 font-medium">Location</th>
                  <th className="px-6 py-3 font-medium">Date</th>
                  <th className="px-6 py-3 font-medium">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {loading ? (
                  // Loading skeleton
                  [...Array(5)].map((_, index) => (
                    <tr key={index} className="animate-pulse">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 bg-gray-300 rounded"></div>
                          <div className="h-4 bg-gray-300 rounded w-20"></div>
                        </div>
                      </td>
                      <td className="px-6 py-4"><div className="h-4 bg-gray-300 rounded w-32"></div></td>
                      <td className="px-6 py-4"><div className="h-4 bg-gray-300 rounded w-24"></div></td>
                      <td className="px-6 py-4"><div className="h-4 bg-gray-300 rounded w-20"></div></td>
                      <td className="px-6 py-4"><div className="h-6 bg-gray-300 rounded w-16"></div></td>
                    </tr>
                  ))
                ) : applications.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="px-6 py-8 text-center text-gray-500">
                      No applications found
                    </td>
                  </tr>
                ) : (
                  applications.map((app, idx) => (
                    <tr key={idx} className="hover:bg-gray-50">
                      <td className="px-6 py-4 flex items-center gap-2">
                        <img
                          src={app.logo}
                          alt={app.company}
                          className="w-6 h-6 object-contain rounded"
                        />
                        <span className="font-medium text-gray-800">
                          {app.company}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-700">{app.title}</td>
                      <td className="px-6 py-4 text-gray-700">{app.location}</td>
                      <td className="px-6 py-4 text-gray-700">{app.date}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`text-xs px-3 py-1 rounded-full font-medium ${
                          statusStyles[app.status]
                        }`}
                      >
                        {app.status}
                      </span>
                    </td>
                  </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Applications;
