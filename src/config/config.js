// Configuration file for the application

export const config = {
  // API Configuration
  API_BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:5000',
  
  // Clerk Configuration
  CLERK_PUBLISHABLE_KEY: import.meta.env.VITE_CLERK_PUBLISHABLE_KEY,
  
  // Application Configuration
  APP_NAME: 'Project-X',
  APP_DESCRIPTION: 'Find your dream job with top companies',
  
  // Pagination
  JOBS_PER_PAGE: 6,
  
  // File Upload
  MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_FILE_TYPES: ['.pdf', '.doc', '.docx'],
  
  // API Endpoints
  ENDPOINTS: {
    JOBS: '/api/jobs',
    APPLICATIONS: '/api/applications',
    USERS: '/api/users',
    WEBHOOKS: '/webhooks',
  },
  
  // Environment
  isDevelopment: import.meta.env.DEV,
  isProduction: import.meta.env.PROD,
};

export default config;
