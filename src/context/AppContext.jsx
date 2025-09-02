import React, { createContext, useEffect } from "react";
import { useState } from "react";
import { jobsData } from "../assets/assets";
import { jobAPI } from "../utils/api";

export const AppContext = createContext(); // creating a new context object

export const AppContextProvider = (props) => {
  const [jobs, setJobs] = useState([]); // state to hold job data
  const [loading, setLoading] = useState(false); // loading state for API calls
  const [error, setError] = useState(null); // error state for API calls

  const [showRecruiterLogin, setShowRecruiterLogin] = useState(false);

  async function fetchJobs() {
    setLoading(true);
    setError(null);
    
    try {
      // Try to fetch jobs from the API
      const data = await jobAPI.getAllJobs();
      setJobs(data.jobs || data); // Handle different response structures
    } catch (error) {
      console.error('Failed to fetch jobs from API, using mock data:', error);
      setError('Failed to connect to server. Using offline data.');
      // Fallback to mock data if API fails
      setJobs(jobsData);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    // Fetch job data from the API when the component mounts
    fetchJobs();
  }, []); // empty dependency array means this effect runs once after the initial render

  const [searchFilter, setSearchFilter] = useState({
    title: "",
    location: "",
  });
  const [isSearched, isSetSearched] = useState(false);
  
  const value = {
    searchFilter, // object with title & location
    setSearchFilter, // function to update searchFilter
    isSearched, // boolean
    isSetSearched, // function to update isSearched
    jobs, // array of job objects
    setJobs, // function to update job state
    showRecruiterLogin, // boolean to control recruiter login visibility
    setShowRecruiterLogin, // function to update recruiter login visibility
    loading, // loading state for API calls
    error, // error state for API calls
    fetchJobs, // function to refresh jobs data
  };

  return (
    <AppContext.Provider value={value}>
      {/* rendering children components like <home />components within the context provider */}
      {props.children}
    </AppContext.Provider>
  );
};
