import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

// Utility function to extract sections from HTML
const extractJobSections = (htmlString) => {
  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlString, "text/html");

  const sections = {};
  let currentHeading = "Job Description";
  let buffer = [];

  doc.body.childNodes.forEach((node) => {
    if (node.nodeName === "H2") {
      // Save the previous section
      if (buffer.length > 0) {
        sections[currentHeading] = buffer.map((el) => el.outerHTML).join("\n");
      }
      // Set new heading
      currentHeading = node.textContent.trim();
      buffer = [];
    } else {
      buffer.push(node);
    }
  });

  // Save last section
  if (buffer.length > 0) {
    sections[currentHeading] = buffer.map((el) => el.outerHTML).join("\n");
  }

  return sections;
};

const ApplyJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { jobs } = useContext(AppContext);

  const job = jobs.find((job) => job._id === id);

  if (!job)
    return <p className="text-center mt-10 text-gray-500">Job not found</p>;

  const sections = extractJobSections(job.description);

  return (
    <section className="w-[90%] md:w-[85%] mx-auto my-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Main Job Info */}
      <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-xl border border-gray-200">
        {/* Header */}
        <div className="flex justify-between flex-col sm:flex-row gap-6 mb-6">
          <div className="flex items-center gap-4">
            <img
              src={job.companyId.image}
              alt="Company logo"
              className="w-12 h-12 rounded-md object-cover shadow"
            />
            <div>
              <h1 className="text-2xl font-semibold text-gray-800">
                {job.title}
              </h1>
              <div className="flex flex-wrap gap-2 text-sm text-gray-500">
                <span>{job.companyId.name}</span>
                <span className="text-gray-400">|</span>
                <span>{job.location}</span>
                <span className="text-gray-400">|</span>
                <span>{job.level}</span>
                <span className="text-gray-400">|</span>
                <span>CTC: ${job.salary}</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <button
              onClick={() => {
                navigate(`/apply/${job._id}`);
                window.scrollTo(0, 0);
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg shadow transition duration-300"
            >
              Apply now
            </button>
            <p className="text-xs text-gray-400 mt-1">
              Posted {job.postedTimeAgo}
            </p>
          </div>
        </div>

        {/* Job Sections */}
        <div className="space-y-10 text-gray-600">
          {Object.entries(sections).map(([heading, content]) => (
            <div key={heading}>
              <h2 className="text-xl font-semibold text-gray-800 mb-4 border-b pb-1">
                {heading}
              </h2>
              <div
                className="prose max-w-none text-gray-600
                  prose-p:mb-3
                  prose-li:mb-1
                  prose-ol:pl-5 prose-ul:pl-5
                  prose-strong:font-semibold prose-strong:text-gray-800"
                dangerouslySetInnerHTML={{ __html: content }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Sidebar */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-gray-700">
          More jobs from {job.companyId.name}
        </h3>
        {jobs
          .filter(
            (j) => j.companyId.name === job.companyId.name && j._id !== job._id
          )
          .slice(0, 3)
          .map((j) => (
            <div
              key={j._id}
              className="p-4 border border-gray-200 rounded-xl bg-white shadow-sm hover:shadow-md transition duration-300"
            >
              <h4 className="font-semibold text-md text-gray-800 mb-1">
                {j.title}
              </h4>
              <p className="text-sm text-gray-500 mb-2 line-clamp-2">
                {j.description.replace(/<[^>]+>/g, "").slice(0, 100)}...
              </p>
              <div className="flex justify-between text-sm">
                <button
                  onClick={() => navigate(`/apply-job/${j._id}`)}
                  className="text-blue-600 hover:underline"
                >
                  Apply now
                </button>
                <button
                  onClick={() => navigate(`/apply-job/${j._id}`)}
                  className="text-gray-500 hover:underline"
                >
                  Learn more
                </button>
              </div>
            </div>
          ))}
      </div>
    </section>
  );
};

export default ApplyJob;
