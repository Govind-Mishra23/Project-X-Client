import React, { useState } from "react";
import sampleResume from "../assets/sample-corporate-resume.pdf";
import profileImg from "../assets/profile_img.png";

const mockApplications = [
  {
    id: 1,
    userName: "Richard Sanford",
    avatar: profileImg,
    jobTitle: "Full Stack Developer",
    location: "Bangalore",
    resume: sampleResume,
  },
  {
    id: 2,
    userName: "Enrique Murphy",
    avatar: profileImg,
    jobTitle: "Data Scientist",
    location: "San Francisco",
    resume: sampleResume,
  },
  {
    id: 3,
    userName: "Alison Powell",
    avatar: profileImg,
    jobTitle: "Marketing Manager",
    location: "London",
    resume: sampleResume,
  },
  {
    id: 4,
    userName: "Richard Sanford",
    avatar: profileImg,
    jobTitle: "UI/UX Designer",
    location: "Dubai",
    resume: sampleResume,
  },
  {
    id: 5,
    userName: "Enrique Murphy",
    avatar: profileImg,
    jobTitle: "Full Stack Developer",
    location: "Hyderabad",
    resume: sampleResume,
  },
  {
    id: 6,
    userName: "Alison Powell",
    avatar: profileImg,
    jobTitle: "Data Scientist",
    location: "New Delhi",
    resume: sampleResume,
  },
  {
    id: 7,
    userName: "Richard Sanford",
    avatar: profileImg,
    jobTitle: "Marketing Manager",
    location: "Chennai",
    resume: sampleResume,
  },
];

const ActionMenu = ({ onAccept, onReject }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative inline-block text-left">
      <button
        onClick={() => setOpen((v) => !v)}
        className="p-2 rounded-full hover:bg-gray-100 focus:outline-none"
        aria-label="Open action menu"
      >
        <span className="text-2xl text-gray-400">&#8230;</span>
      </button>
      {open && (
        <div className="origin-top-right absolute right-0 mt-2 w-28 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-10">
          <div className="py-1">
            <button
              onClick={() => { setOpen(false); onAccept(); }}
              className="block w-full text-left px-4 py-2 text-sm text-blue-600 hover:bg-gray-100"
            >
              Accept
            </button>
            <button
              onClick={() => { setOpen(false); onReject(); }}
              className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
            >
              Reject
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const ViewApplications = () => {
  const [applications, setApplications] = useState(mockApplications);

  const handleAccept = (id) => {
    // Accept logic here
    alert(`Accepted application #${id}`);
  };
  const handleReject = (id) => {
    // Reject logic here
    alert(`Rejected application #${id}`);
  };

  return (
    <div className="max-w-6xl mx-auto mt-6">
      <div className="bg-white rounded-xl shadow p-4">
        <table className="min-w-full divide-y divide-gray-200">
          <thead>
            <tr>
              <th className="px-4 py-3 text-left text-base font-semibold text-gray-700">#</th>
              <th className="px-4 py-3 text-left text-base font-semibold text-gray-700">User name</th>
              <th className="px-4 py-3 text-left text-base font-semibold text-gray-700">Job Title</th>
              <th className="px-4 py-3 text-left text-base font-semibold text-gray-700">Location</th>
              <th className="px-4 py-3 text-left text-base font-semibold text-gray-700">Resume</th>
              <th className="px-4 py-3 text-left text-base font-semibold text-gray-700">Action</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {applications.map((app, idx) => (
              <tr key={app.id}>
                <td className="px-4 py-4 text-lg text-gray-700 font-medium">{idx + 1}</td>
                <td className="px-4 py-4 flex items-center gap-3">
                  <img
                    src={app.avatar}
                    alt={app.userName}
                    className="w-10 h-10 rounded-full object-cover border border-gray-200"
                  />
                  <span className="text-lg font-medium text-gray-800">{app.userName}</span>
                </td>
                <td className="px-4 py-4 text-lg text-gray-700">{app.jobTitle}</td>
                <td className="px-4 py-4 text-lg text-gray-700">{app.location}</td>
                <td className="px-4 py-4">
                  <a
                    href={app.resume}
                    download
                    className="inline-flex items-center px-5 py-2 bg-blue-100 text-blue-600 font-medium rounded-lg hover:bg-blue-200 transition"
                  >
                    Resume
                    <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 4v12" />
                    </svg>
                  </a>
                </td>
                <td className="px-4 py-4">
                  <ActionMenu
                    onAccept={() => handleAccept(app.id)}
                    onReject={() => handleReject(app.id)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ViewApplications;