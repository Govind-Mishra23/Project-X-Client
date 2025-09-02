import React, { useRef } from "react";
import logo from "../assets/logo.png";
import { assets } from "../assets/assets";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Hero = () => {
  const companies = [
    { name: "Google", logo: assets.google },
    { name: "Microsoft", logo: assets.microsoft_logo },
    { name: "Amazon", logo: assets.amazon_logo },
    { name: "Wallmart", logo: assets.walmart_logo },
  ];

  const {setSearchFilter, isSetSearched} = useContext(AppContext);

  const titleRef = useRef(null); 
  const locationRef = useRef(null);

  const onSearch = (e) => {
    e.preventDefault();
    console.log("title:", titleRef.current.value, "location:", locationRef.current.value);
    setSearchFilter({
      title: titleRef.current.value,
      location: locationRef.current.value,
    });
    isSetSearched(true);
  };

  return (
    <>
      <div className="relative w-[80%] min-h-[35vh] mx-auto mt-10 px-6 py-12 flex items-center justify-center rounded-[2rem] bg-white/10 backdrop-blur border border-white/30 shadow-[0_2px_10px_0_rgba(31,38,135,0.2)] ring-1 ring-white/20 overflow-hidden before:content-[''] before:absolute before:inset-0 before:rounded-[2rem] before:pointer-events-none before:bg-gradient-to-br before:from-cyan-300/30 before:to-purple-300/20 before:blur-2xl before:opacity-60 after:content-[''] after:absolute after:inset-0 after:rounded-[2rem] after:pointer-events-none after:ring-2 after:ring-cyan-300/30 after:animate-glow">
        {/* Glowing Blobs */}
        <div className="absolute -top-16 -left-16 w-80 h-80 bg-cyan-300/40 rounded-full blur-3xl opacity-60 animate-pulse z-0" />
        <div className="absolute -bottom-16 -right-16 w-80 h-80 bg-purple-400/30 rounded-full blur-3xl opacity-50 animate-pulse z-0" />
        <div className="absolute top-1/2 left-1/2 w-1/2 h-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/10 rounded-full blur-2xl opacity-20 z-0" />

        {/* Glowing border div */}
        <div
          className="pointer-events-none absolute inset-0 rounded-[2rem] z-10 animate-glow"
          style={{ border: "2px solid transparent" }}
        />

        {/* Main Content */}
        <div className="bg-white/80 rounded-xl shadow-xl p-8 max-w-2xl w-full relative z-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#232946] mb-2 text-center">
            Over 1000+ <span className="text-cyan-600">jobs to apply</span>
          </h1>
          <p className="text-gray-700 text-center mb-8">
            Search thousands of jobs from top companies. Your future starts
            here.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 items-center justify-center">
            {/* Job Search Input */}
            <div className="relative w-full sm:w-64 group input-container">
              <input
                type="text"
                placeholder="Search jobs..."
                className="w-full h-10 px-3 pr-10 border-[2.5px] border-black text-sm tracking-widest uppercase transition duration-200 focus:outline-none focus:border-[0.5px] focus:shadow-[-5px_-5px_0px_black] input"
                ref={titleRef}
              />
              <span className="absolute right-2 top-1/2 -translate-y-1/2 group-hover:animate-search-bounce icon">
                <svg width="19px" height="19px" viewBox="0 0 24 24" fill="none">
                  <path
                    opacity="1"
                    d="M14 5H20"
                    stroke="#000"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    opacity="1"
                    d="M14 8H17"
                    stroke="#000"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M21 11.5C21 16.75 16.75 21 11.5 21C6.25 21 2 16.75 2 11.5C2 6.25 6.25 2 11.5 2"
                    stroke="#000"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    opacity="1"
                    d="M22 22L20 20"
                    stroke="#000"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </div>

            {/* Location Input */}
            <div className="relative w-full sm:w-48 group input-container">
              <input
                type="text"
                placeholder="Location"
                className="w-full h-10 px-3 pr-10 border-[2.5px] border-black text-sm tracking-widest uppercase transition duration-200 focus:outline-none focus:border-[0.5px] focus:shadow-[-5px_-5px_0px_black] input"
                ref={locationRef}
              />
              <span className="absolute right-2 top-1/2 -translate-y-1/2 group-hover:animate-search-bounce icon">
                <svg width="19px" height="19px" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 21C12 21 19 13.5 19 9.5C19 6.18629 15.866 3 12 3C8.13401 3 5 6.18629 5 9.5C5 13.5 12 21 12 21Z"
                    stroke="#000"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx="12"
                    cy="9.5"
                    r="2.5"
                    stroke="#000"
                    strokeWidth="2"
                  />
                </svg>
              </span>
            </div>

            {/* Search Button */}
            <button
              type="submit"
              className="h-10 px-6 bg-cyan-600 text-white font-bold uppercase tracking-widest rounded-md border-2 border-cyan-600 hover:bg-white hover:text-cyan-600 transition-all duration-200 shadow-md"
                onClick={onSearch}
            >
              Search
            </button>
          </form>
        </div>

        <style>
          {`
            @keyframes glow {
              0%, 100% {
                box-shadow:
                  0 0 32px 8px rgba(59,130,246,0.12),
                  0 0 0 0 rgba(34,211,238,0.10),
                  0 0 0 0 rgba(255,255,255,0.10);
              }
              50% {
                box-shadow:
                  0 0 48px 16px rgba(59,130,246,0.22),
                  0 0 0 8px rgba(34,211,238,0.18),
                  0 0 0 12px rgba(255,255,255,0.12);
              }
            }
            .animate-glow {
              animation: glow 3s ease-in-out infinite;
            }
            .animate-search-bounce {
              animation: search-bounce 1s linear infinite;
            }
            @keyframes search-bounce {
              0%, 100% { transform: translateY(-50%) scale(1); }
              50% { transform: translateY(-50%) scale(1.1); }
            }
          `}
        </style>
      </div>

      {/* Trusted Companies Section */}
      <section className="w-[80%] mx-auto mt-8">
        <div className="bg-white/10 backdrop-blur-md border border-black/20 rounded-xl p-4 flex flex-row items-center gap-4 flex-wrap">
          <h2 className="text-base sm:text-lg text-black/90 font-semibold whitespace-nowrap mr-4">
            Trusted by top companies:
          </h2>
          {companies.map((company, idx) => (
            <div
              key={idx}
              className="flex items-center justify-center w-20 h-12 bg-white/20 rounded-lg p-2 hover:scale-105 transition-transform duration-200"
            >
              <img
                src={company.logo}
                alt={company.name}
                className="max-h-full max-w-full object-contain"
              />
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Hero;
