// API utility functions for making HTTP requests to the backend
import config from '../config/config.js';

const API_BASE_URL = config.API_BASE_URL;

// Generic API request function
const apiRequest = async (endpoint, options = {}) => {
  try {
    const url = `${API_BASE_URL}${endpoint}`;
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`API request failed for ${endpoint}:`, error);
    throw error;
  }
};

// Job-related API functions
export const jobAPI = {
  // Get all jobs
  getAllJobs: () => apiRequest('/api/jobs'),
  
  // Get job by ID
  getJobById: (id) => apiRequest(`/api/jobs/${id}`),
  
  // Create new job
  createJob: (jobData) => apiRequest('/api/jobs', {
    method: 'POST',
    body: JSON.stringify(jobData),
  }),
  
  // Update job
  updateJob: (id, jobData) => apiRequest(`/api/jobs/${id}`, {
    method: 'PUT',
    body: JSON.stringify(jobData),
  }),
  
  // Delete job
  deleteJob: (id) => apiRequest(`/api/jobs/${id}`, {
    method: 'DELETE',
  }),
  
  // Get jobs by filters
  getJobsByFilter: (filters) => {
    const searchParams = new URLSearchParams(filters);
    return apiRequest(`/api/jobs/search?${searchParams}`);
  },
};

// Application-related API functions
export const applicationAPI = {
  // Get all applications for a user
  getUserApplications: (userId) => apiRequest(`/api/applications/user/${userId}`),
  
  // Get applications for a specific job
  getJobApplications: (jobId) => apiRequest(`/api/applications/job/${jobId}`),
  
  // Submit job application
  submitApplication: (applicationData) => apiRequest('/api/applications', {
    method: 'POST',
    body: JSON.stringify(applicationData),
  }),
  
  // Update application status
  updateApplicationStatus: (applicationId, status) => apiRequest(`/api/applications/${applicationId}`, {
    method: 'PUT',
    body: JSON.stringify({ status }),
  }),
};

// User-related API functions
export const userAPI = {
  // Get user profile
  getUserProfile: (userId) => apiRequest(`/api/users/${userId}`),
  
  // Update user profile
  updateUserProfile: (userId, userData) => apiRequest(`/api/users/${userId}`, {
    method: 'PUT',
    body: JSON.stringify(userData),
  }),
  
  // Upload user resume
  uploadResume: (userId, formData) => apiRequest(`/api/users/${userId}/resume`, {
    method: 'POST',
    body: formData,
    headers: {}, // Let browser set Content-Type for FormData
  }),
};

export default {
  jobAPI,
  applicationAPI,
  userAPI,
};
