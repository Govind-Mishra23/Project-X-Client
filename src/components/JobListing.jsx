import React, { use, useState } from "react";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { useEffect } from "react";
import { assets, JobCategories, JobLocations } from "../assets/assets";
import NoJobsFound from "./NoJobsFound";
import { useNavigate } from "react-router-dom";

const JobListing = () => {
  const { isSearched, searchFilter, setSearchFilter, jobs, loading, error } =
    useContext(AppContext);

  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedLocations, setSelectedLocations] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState(jobs);

  const navigate = useNavigate();

  const [page, setPage] = useState(1);

  // Animation helpers
  const handleCategory = (cat) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };
  const handleLocation = (loc) => {
    setSelectedLocations((prev) =>
      prev.includes(loc) ? prev.filter((l) => l !== loc) : [...prev, loc]
    );
  };

  useEffect(() => {
    const matchCategories = (job) =>
      selectedCategories.length === 0 ||
      selectedCategories.includes(job.category);
    const matchLocations = (job) =>
      selectedLocations.length === 0 ||
      selectedLocations.includes(job.location);

    const matchsTitle = (job) =>
      searchFilter.title === "" ||
      job.title.toLowerCase().includes(searchFilter.title.toLowerCase());

    const matchsLocation = (job) =>
      searchFilter.location === "" ||
      job.location.toLowerCase().includes(searchFilter.location.toLowerCase());

    const newFilteredJobs = jobs
      .slice()
      .reverse()
      .filter(
        (job) =>
          matchCategories(job) &&
          matchLocations(job) &&
          matchsTitle(job) &&
          matchsLocation(job)
      );

    setFilteredJobs(newFilteredJobs);
    setPage(1); // Reset to first page when filters change
  }, [jobs, selectedCategories, selectedLocations, searchFilter]);

  return (
    <div className="flex w-full min-h-screen bg-gradient-to-br from-[#f8fafc] to-[#e0e7ef]">
      {/* Sidebar */}
      <aside className="w-full max-w-xs bg-white/60 backdrop-blur-xl border-r border-gray-200 p-8 flex flex-col gap-8 shadow-xl min-h-screen">
        {/*  Search filter from hero components */}

        {isSearched &&
        (searchFilter.title != "" || searchFilter.location != "") ? (
          <div>
            {/* current search if user has applied any search */}

            <h3 className="font-semibold text-gray-900 mb-2">Current Search</h3>

            <div>
              {searchFilter.title && (
                <span className="inline-flex items-center bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-medium mr-2 mb-2 shadow-sm hover:shadow-md transition-all duration-200">
                  <span>{searchFilter.title}</span>
                  <button
                    onClick={() =>
                      setSearchFilter((prev) => ({ ...prev, title: "" }))
                    }
                    className="ml-2 bg-blue-200 hover:bg-blue-300 text-blue-800 rounded-full p-1 transition duration-150 ease-in-out"
                    aria-label={`Remove ${searchFilter.title}`}
                  >
                    <img src={assets.cross_icon} alt="" className="w-3 h-3" />
                  </button>
                </span>
              )}

              {searchFilter.location && (
                <span className="inline-flex items-center bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-medium mr-2 mb-2 shadow-sm hover:shadow-md transition-all duration-200">
                  <span>{searchFilter.location}</span>
                  <button
                    onClick={() =>
                      setSearchFilter((prev) => ({ ...prev, location: "" }))
                    }
                    className="ml-2 bg-blue-200 hover:bg-blue-300 text-blue-800 rounded-full p-1 transition duration-150 ease-in-out"
                    aria-label={`Remove ${searchFilter.location}`}
                  >
                    <img src={assets.cross_icon} alt="" className="w-3 h-3" />
                  </button>
                </span>
              )}
            </div>
          </div>
        ) : (
          <div className="text-center text-gray-500">No search applied</div>
        )}

        {/* Categories */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-2">
            Search by Categories
          </h3>
          <ul className="space-y-2">
            {JobCategories.map((cat) => (
              <li key={cat} className="flex items-center gap-2">
                <label className="flex items-center cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(cat)}
                    onChange={() => handleCategory(cat)}
                    className="accent-blue-600 w-4 h-4 rounded transition-all duration-200 group-hover:scale-110"
                  />
                  <span
                    className={`ml-2 text-gray-800 group-hover:text-blue-600 transition-colors duration-200 ${
                      selectedCategories.includes(cat) ? "font-semibold" : ""
                    }`}
                  >
                    {cat}{" "}
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </div>
        {/* Locations */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-2">
            Search by Location
          </h3>
          <ul className="space-y-2">
            {JobLocations.map((loc) => (
              <li key={loc} className="flex items-center gap-2">
                <label className="flex items-center cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={selectedLocations.includes(loc)}
                    onChange={() => handleLocation(loc)}
                    className="accent-pink-500 w-4 h-4 rounded transition-all duration-200 group-hover:scale-110"
                  />
                  <span
                    className={`ml-2 text-gray-800 group-hover:text-pink-500 transition-colors duration-200 ${
                      selectedLocations.includes(loc) ? "font-semibold" : ""
                    }`}
                  >
                    {loc}{" "}
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-2">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Latest jobs
            </h1>
            <p className="text-gray-500 text-base mt-1">
              Get your desired job from top companies
            </p>
          </div>
        </div>
        {/* Job Cards Grid */}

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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {[...Array(6)].map((_, index) => (
              <div key={index} className="bg-white/80 border border-gray-200 rounded-2xl shadow-lg p-6 animate-pulse">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-gray-300 rounded-lg"></div>
                  <div className="flex-1">
                    <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-gray-300 rounded w-1/2"></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="h-3 bg-gray-300 rounded w-full"></div>
                  <div className="h-3 bg-gray-300 rounded w-2/3"></div>
                </div>
              </div>
            ))}
          </div>
        ) : filteredJobs.length === 0 ? (
          <NoJobsFound />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredJobs.slice((page - 1) * 6, page * 6).map((job) => (
              <div
                key={job.id}
                className="bg-white/80 border border-gray-200 rounded-2xl shadow-lg p-6 flex flex-col gap-3 transition-transform duration-200 "
              >
                <div className="flex items-center gap-3 mb-2">
                  <img
                    src={job.companyId["image"]}
                    alt="logo"
                    className="w-10 h-10 rounded-lg shadow"
                  />
                  <div>
                    <h3 className="font-semibold text-lg text-gray-900">
                      {job.title}
                    </h3>
                    <div className="flex gap-2 mt-1">
                      <span className="inline-flex items-center justify-center px-2 py-0.5 rounded bg-blue-100 text-blue-700 text-xs font-medium animate-fade-in">
                        {job.location}
                      </span>
                      <span className="inline-flex items-center justify-center px-2 py-0.5 rounded bg-pink-100 text-pink-700 text-xs font-medium animate-fade-in">
                        {job.level}
                      </span>
                    </div>
                  </div>
                </div>
                <p
                  className="text-gray-600 text-sm mb-4"
                  dangerouslySetInnerHTML={{
                    __html:
                      job.description
                        .split(" ")
                        .slice(0, 30) // limit to ~25 words (adjust as needed)
                        .join(" ") +
                      (job.description.split(" ").length > 30 ? "..." : ""),
                  }}
                ></p>

                <div className="flex gap-3 mt-auto">
                  <button
                    onClick={() => {
                      navigate(`/apply-job/${job._id}`);
                      scrollTo(0, 0);
                    }}
                    className="relative px-4 py-2 text-white text-sm font-medium rounded-md bg-gradient-to-b from-blue-600 to-blue-700 shadow-[inset_2px_2px_2px_rgba(255,255,255,0.5),4px_4px_6px_rgba(0,0,0,0.1)] hover:shadow-[4px_4px_6px_rgba(255,255,255,0),-4px_-4px_6px_rgba(116,125,136,0),inset_-4px_-4px_6px_rgba(255,255,255,0.2),inset_4px_4px_6px_rgba(0,0,0,0.4)] transition-all duration-300"
                  >
                    Apply
                  </button>

                  <button className="bg-white border border-gray-300 hover:bg-gray-100 text-gray-700 text-sm font-medium px-3 py-1.5 rounded-md shadow-sm transition duration-200 focus:ring-2 focus:ring-gray-200">
                    Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {filteredJobs.length > 0 && (
          <div className="flex justify-center items-center gap-2 mt-10">
            <button
              onClick={() => {
                page > 1 ? setPage((prev) => prev - 1) : setPage(1);
              }}
              className="w-8 h-8 rounded-md flex items-center justify-center font-semibold border bg-white text-gray-700 border-gray-200 hover:bg-blue-50"
            >
              &lt;
            </button>
            {Array.from({ length: Math.ceil(filteredJobs.length / 6) }).map(
              (_, index) => (
                <button
                  onClick={(e) => setPage(index + 1)}
                  key={index}
                  className={`w-8 h-8 rounded-md flex items-center justify-center font-semibold border transition-all duration-200 ${
                    index + 1 === page
                      ? "bg-blue-600 text-white border-blue-600 shadow"
                      : "bg-white text-gray-700 border-gray-200 hover:bg-blue-50"
                  }`}
                >
                  {index + 1}
                </button>
              )
            )}
            <button
              onClick={() => {
                page < Math.ceil(filteredJobs.length / 6)
                  ? setPage((prev) => prev + 1)
                  : setPage(Math.ceil(filteredJobs.length / 6));
              }}
              className="w-8 h-8 rounded-md flex items-center justify-center font-semibold border bg-white text-gray-700 border-gray-200 hover:bg-blue-50"
            >
              &gt;
            </button>
          </div>
        )}
      </main>
      {/* Animations */}
      <style>
        {`
          @keyframes fade-in {
            from { opacity: 0; transform: translateY(10px);}
            to { opacity: 1; transform: translateY(0);}
          }
          .animate-fade-in {
            animation: fade-in 0.6s cubic-bezier(.4,0,.2,1) both;
          }
          @keyframes pop {
            0% { transform: scale(0.95);}
            60% { transform: scale(1.05);}
            100% { transform: scale(1);}
          }
          .animate-pop {
            animation: pop 0.3s cubic-bezier(.4,0,.2,1) both;
          }
        `}
      </style>
    </div>
  );
};

export default JobListing;
