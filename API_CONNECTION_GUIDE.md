# API Connection Guide

## Overview
The frontend is now properly configured to connect to the backend API. This document explains how the connection works and how to extend it.

## Configuration

### Environment Variables
- `VITE_API_URL`: Backend API base URL (default: http://localhost:5000)
- `VITE_CLERK_PUBLISHABLE_KEY`: Clerk authentication key

### Files Structure
```
client/src/
├── config/
│   └── config.js          # Application configuration
├── utils/
│   └── api.js             # API utility functions
└── context/
    └── AppContext.jsx     # Global state management with API integration
```

## API Integration

### 1. API Utility (`src/utils/api.js`)
- Centralized HTTP request handling
- Error handling and retry logic
- Consistent request/response format
- Three main API categories:
  - `jobAPI`: Job-related operations
  - `applicationAPI`: Application management
  - `userAPI`: User profile operations

### 2. Context Updates (`src/context/AppContext.jsx`)
- `fetchJobs()`: Now makes real API calls with fallback to mock data
- Added loading and error states
- Graceful degradation when API is unavailable

### 3. Component Updates
- **JobListing**: Shows loading skeleton and error messages
- **ManageJobs**: Fetches user's jobs with CRUD operations
- **AddJob**: Posts new jobs to API with loading states
- **Applications**: Displays user applications with API integration

## API Endpoints Expected

The frontend expects these backend endpoints:

### Jobs
- `GET /api/jobs` - Get all jobs
- `GET /api/jobs/:id` - Get job by ID
- `POST /api/jobs` - Create new job
- `PUT /api/jobs/:id` - Update job
- `DELETE /api/jobs/:id` - Delete job
- `GET /api/jobs/search?title=...&location=...` - Search jobs

### Applications
- `GET /api/applications/user/:userId` - Get user's applications
- `GET /api/applications/job/:jobId` - Get job applications
- `POST /api/applications` - Submit application
- `PUT /api/applications/:id` - Update application status

### Users
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id` - Update user profile
- `POST /api/users/:id/resume` - Upload resume

## Development Workflow

### 1. Testing with Mock Data
If the backend is not available, the app will:
- Show error messages indicating offline mode
- Fall back to mock data from `assets.js`
- Continue to function for UI development

### 2. Connecting to Backend
1. Ensure backend is running on port 5000
2. Set `VITE_API_URL=http://localhost:5000` in `.env`
3. Implement the expected API endpoints in the backend
4. Test each feature end-to-end

### 3. Error Handling
- Network errors show user-friendly messages
- Loading states prevent multiple submissions
- Graceful fallbacks maintain usability

## Next Steps

### Backend Implementation Needed:
1. **Job Management API**: CRUD operations for jobs
2. **Application System**: Job application workflow
3. **User Management**: Profile and resume handling
4. **Authentication Integration**: Clerk webhook handling
5. **File Upload**: Resume upload functionality

### Recommended Backend Structure:
```
server/
├── routes/
│   ├── jobs.js
│   ├── applications.js
│   └── users.js
├── middleware/
│   ├── auth.js
│   └── upload.js
└── controllers/
    ├── jobController.js
    ├── applicationController.js
    └── userController.js
```

## Security Considerations
- API requests include proper headers
- File uploads are validated
- User authentication via Clerk
- Rate limiting should be implemented on backend
- Input validation on both frontend and backend

## Performance Optimizations
- API responses are cached in context
- Loading states prevent duplicate requests
- Pagination for large datasets
- Image optimization for logos and profiles
