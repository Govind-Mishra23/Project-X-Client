import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { useOutletContext } from "react-router-dom";
import { jobAPI } from "../utils/api";
import { AppContext } from "../context/AppContext";
import { useUser } from "@clerk/clerk-react";

const ManageJobs = () => {
  const { setActiveTab } = useOutletContext();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { user } = useUser();

  // Fetch jobs when component mounts
  useEffect(() => {
    fetchUserJobs();
  }, [user]); // Add user as dependency

  const fetchUserJobs = async () => {
    if (!user) return;
    
    setLoading(true);
    setError(null);
    
    try {
      // In a real implementation, you'd fetch jobs by the recruiter's company ID
      // For now, we'll fetch all jobs and filter by user
      const data = await jobAPI.getAllJobs();
      setJobs(data.jobs || data);
    } catch (error) {
      console.error('Failed to fetch jobs:', error);
      setError('Failed to load jobs. Please try again.');
      // Fallback to mock data
      const mockJobs = [
        {
          id: 1,
          title: "Full Stack Developer",
          date: "2024-06-01",
          location: "Bangalore",
          applicants: 12,
        },
        {
          id: 2,
          title: "Data Scientist",
          date: "2024-05-28",
          location: "San Francisco",
          applicants: 8,
        },
        {
          id: 3,
          title: "Marketing Manager",
          date: "2024-05-20",
          location: "London",
          applicants: 5,
        },
        {
          id: 4,
          title: "UI/UX Designer",
          date: "2024-05-15",
          location: "Dubai",
          applicants: 10,
        },
        {
          id: 5,
          title: "Full Stack Developer",
          date: "2024-05-10",
          location: "Hyderabad",
          applicants: 7,
        },
        {
          id: 6,
          title: "Data Scientist",
          date: "2024-05-05",
          location: "New Delhi",
          applicants: 3,
        },
        {
          id: 7,
          title: "Marketing Manager",
          date: "2024-05-01",
          location: "Chennai",
          applicants: 9,
        },
      ];
      setJobs(mockJobs);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteJob = async (jobId) => {
    if (!confirm('Are you sure you want to delete this job?')) return;
    
    try {
      await jobAPI.deleteJob(jobId);
      setJobs(jobs.filter(job => job.id !== jobId));
    } catch (error) {
      console.error('Failed to delete job:', error);
      alert('Failed to delete job. Please try again.');
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-6">
      <div className="bg-white rounded-xl shadow p-4">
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

        {/* Loading State */}
        {loading ? (
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-1/4 mb-4"></div>
            <div className="space-y-3">
              {[...Array(5)].map((_, index) => (
                <div key={index} className="h-12 bg-gray-300 rounded"></div>
              ))}
            </div>
          </div>
        ) : (
          <>
            <table className="min-w-full divide-y divide-gray-200">
              <thead>
                <tr>
                  <th className="px-4 py-3 text-left text-base font-semibold text-gray-700">
                    Job Title
                  </th>
                  <th className="px-4 py-3 text-left text-base font-semibold text-gray-700">
                    Date
                  </th>
                  <th className="px-4 py-3 text-left text-base font-semibold text-gray-700">
                    Location
                  </th>
                  <th className="px-4 py-3 text-left text-base font-semibold text-gray-700">
                    Applicants
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {jobs.map((job) => (
                  <tr key={job.id}>
                    <td className="px-4 py-4 text-lg text-gray-800">{job.title}</td>
                    <td className="px-4 py-4 text-lg text-gray-700">
                      {new Date(job.date).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-4 text-lg text-gray-700">
                      {job.location}
                    </td>
                    <td className="px-4 py-4 text-lg text-blue-600 font-semibold">
                      {job.applicants}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="flex justify-end items-center h-10 w-full">
              <button
                onClick={() => {
                  navigate("/dashboard/add-job");
                  setActiveTab("add-job");
                }}
                className="px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800 transition duration-200"
              >
                Add New Job
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ManageJobs;
