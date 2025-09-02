import React from "react";

const NoJobsFound = () => {
  return (
    <div className="flex flex-col items-center justify-center w-full h-[24rem] relative select-none">
      {/* TV and Antenna */}
      <div className="relative z-10 flex flex-col items-center mt-8">
        {/* Antenna */}
        <div className="relative flex flex-col items-center mb-[-2.5rem]">
          <div className="w-16 h-16 rounded-full border-2 border-blue-400 bg-blue-200 relative flex items-center justify-center">
            <div className="absolute w-10 h-12 left-4 top-2 rounded-[45%] rotate-[140deg] border-4 border-transparent shadow-inner shadow-blue-400/40" />
          </div>
          {/* Antenna rods */}
          <div className="absolute left-1 top-1 w-24 h-2 bg-gradient-to-r from-blue-900 to-blue-400 rounded-full rotate-[-25deg] origin-left" />
          <div className="absolute right-1 top-2 w-24 h-2 bg-gradient-to-r from-blue-900 to-blue-400 rounded-full rotate-[25deg] origin-right" />
          {/* Antenna tips */}
          <div className="absolute left-[-1.5rem] top-[-1.5rem] w-4 h-4 rounded-full border-2 border-blue-400 bg-blue-200" />
          <div className="absolute right-[-1.5rem] top-[-1.5rem] w-4 h-4 rounded-full border-2 border-blue-400 bg-blue-200" />
        </div>
        {/* TV body */}
        <div className="relative w-72 h-40 md:w-[22rem] md:h-52 bg-blue-100 border-2 border-blue-400 rounded-2xl shadow-lg flex flex-col items-center justify-center">
          {/* TV screen */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-28 md:w-80 md:h-36 bg-gradient-to-br from-blue-700 to-blue-400 border-2 border-blue-900 rounded-xl flex items-center justify-center shadow-inner">
            <span className="text-white text-2xl md:text-3xl font-bold px-4 py-2 bg-blue-900/80 rounded-lg tracking-widest transition-transform transition-shadow duration-200 hover:scale-105 hover:shadow-lg">NOT FOUND</span>
          </div>
          {/* TV buttons */}
          <div className="absolute bottom-3 left-6 flex gap-2">
            <div className="w-5 h-5 rounded-full bg-blue-400 border-2 border-blue-700 shadow-inner" />
            <div className="w-5 h-5 rounded-full bg-blue-300 border-2 border-blue-500 shadow-inner" />
          </div>
          {/* TV speakers */}
          <div className="absolute bottom-3 right-6 flex flex-col gap-1">
            <div className="flex gap-1">
              <div className="w-2 h-2 rounded-full bg-blue-400 border border-blue-700" />
              <div className="w-2 h-2 rounded-full bg-blue-300 border border-blue-500" />
              <div className="w-2 h-2 rounded-full bg-blue-200 border border-blue-400" />
            </div>
            <div className="w-6 h-1 bg-blue-400 rounded" />
            <div className="w-6 h-1 bg-blue-300 rounded" />
          </div>
        </div>
        {/* TV stand */}
        <div className="flex flex-row items-center justify-center gap-8 mt-2">
          <div className="w-12 h-4 bg-blue-300 border-2 border-blue-400 rounded-b-lg" />
          <div className="w-12 h-4 bg-blue-200 border-2 border-blue-300 rounded-b-lg" />
        </div>
        <div className="w-72 h-1 bg-blue-400 rounded-full mt-1" />
      </div>
      {/* Suggestion text */}
      <div className="mt-8 text-center">
        <p className="text-lg font-semibold text-blue-700">No jobs found</p>
        <p className="text-base text-blue-500 mt-1">Try searching for a different job or adjust your filters.</p>
      </div>
    </div>
  );
};

export default NoJobsFound; 