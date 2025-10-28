# TALENTFLOW - Feature List

## Overview
TALENTFLOW is a comprehensive mini hiring platform built with React, TypeScript, and modern web technologies. This document outlines all implemented features.

## Jobs Management

### Job Board
- **Location**: `/` (Home page)
- **Features**:
  - Grid layout displaying all jobs with key information
  - Status badges (Active/Archived) with color coding
  - Tags display for each job
  - Click to navigate to job details
  - Edit button on each card

### Job Filtering
- **Search**: Filter jobs by title (client-side)
- **Status Filter**: Filter by Active or Archived status
- **Tag Filter**: Filter by comma-separated tags
- **Real-time Filtering**: Filters apply with debounce (300ms)

### Job Pagination
- Server-like pagination with page size control
- Navigate between pages with Previous/Next buttons
- Current page indicator

### Create/Edit Jobs
- **Modal Interface**: Clean modal for creating and editing jobs
- **Validation**: 
  - Title is required
  - Automatic slug generation (lowercase with hyphens)
  - Unique slug validation
- **Fields**: Title, Tags (comma-separated), Status
- **Save & Close**: Automatically refreshes job list on success

### Archive/Unarchive
- **Job Detail Page**: Navigate from job card or URL
- **Deep Linking**: Access via `/jobs/:id`
- **Toggle Action**: Archive or unarchive with visual feedback
- **Status Indicator**: Clear badge showing current status

### Drag-and-Drop Reordering
- **Optimistic UI**: Immediate visual feedback
- **Rollback on Error**: Reverts to previous order if request fails
- **Persistent**: Changes saved to mock API

## Candidates Management

### Candidates Kanban Board
- **Location**: `/candidates`
- **Features**:
  - 6 columns representing hiring stages:
    - Applied
    - Screen
    - Tech Interview
    - Offer
    - Hired
    - Rejected
  - Drag-and-drop between columns
  - Visual feedback during drag
  - Candidate count per column

### Candidate Search
- **Real-time Search**: Filter by name or email
- **Client-side Filtering**: Instant results as you type
- **1000 Candidates**: Efficient handling of large dataset

### Candidate Cards
- Display name and email
- Note count indicator
- Click to view full profile

### Candidate Profile
- **Location**: `/candidates/:id`
- **Features**:
  - Full name and email display
  - Current stage with badge
  - Timeline view (status changes)
  - Notes section with add/display functionality
  - Back navigation

### Notes System
- Add notes on candidate profiles
- Mention support (basic implementation)
- Display author and timestamp
- Character count for long notes

## Assessments

### Assessment Builder
- **Location**: `/assessments/:jobId`
- **Access**: From job detail page "Manage Assessment" button

### Builder Features
- **Sections**: Organize questions into sections
- **Questions**: Multiple question types:
  - Short Text (with max length)
  - Long Text (with max length)
  - Single Choice (radio buttons)
  - Multiple Choice (checkboxes)
  - Numeric (with min/max range)
  - File Upload (stub implementation)

### Question Configuration
- **Type Selection**: Dropdown to select question type
- **Options Editor**: Multi-line textarea for choice options
- **Required Toggle**: Checkbox to mark required fields
- **Range Inputs**: For numeric questions
- **Delete Button**: Remove unwanted questions

### Live Preview
- Toggle between Builder and Preview tabs
- **Interactive Form**: Fully functional assessment form
- **Side-by-Side**: Builder on left, Preview on right
- **JSON View**: See assessment structure in JSON format
- **Form Validation**: 
  - Required fields enforced
  - Max length restrictions
  - Numeric range validation

### Persistence
- **IndexedDB**: Save assessments using Dexie
- **Mock API**: Simulate backend storage
- **Save Button**: Manual save with success feedback
- **State Management**: Maintains builder state locally

## Mock API Features

### Network Simulation
- **Artificial Latency**: 200-1200ms random delay
- **Error Simulation**: 10% chance of 500 error on write operations
- **Realistic Behavior**: Simulates real-world API conditions

### Endpoints Implemented
- `GET /api/jobs` - List jobs with filtering and pagination
- `GET /api/jobs/:id` - Get single job
- `POST /api/jobs` - Create job
- `PUT /api/jobs/:id` - Update job
- `PATCH /api/jobs/:id/archive` - Toggle archive status
- `POST /api/jobs/reorder` - Reorder jobs
- `GET /api/candidates` - List candidates with stage filter
- `GET /api/candidates/:id` - Get single candidate
- `PUT /api/candidates/:id/stage` - Update candidate stage
- `GET /api/assessments` - List assessments
- `GET /api/assessments/:id` - Get assessment
- `GET /api/assessments/job/:jobId` - Get assessment for job

### Seed Data
- **25 Jobs**: Diverse job titles with tags
- **1000 Candidates**: Random names and emails
- **3 Assessments**: Pre-configured with 10 questions each
- **Random Assignment**: Candidates assigned to random jobs and stages

## UI/UX Features

### Design System
- **Color Scheme**: Modern blue and gray palette
- **Typography**: System fonts for optimal rendering
- **Spacing**: Consistent padding and margins
- **Border Radius**: Rounded corners for modern look
- **Shadows**: Subtle elevation for depth

### Interactions
- **Hover Effects**: Transform and shadow on cards
- **Loading States**: Clear loading indicators
- **Error Handling**: User-friendly error messages
- **Success Feedback**: Visual confirmation of actions
- **Transitions**: Smooth animations throughout

### Responsive Design
- **Grid Layout**: Responsive grid for job cards
- **Flexible Kanban**: Horizontal scroll on smaller screens
- **Modal Centering**: Centered on all screen sizes
- **Touch-Friendly**: Large click targets

### Accessibility
- **Keyboard Navigation**: Tab through all interactive elements
- **Focus States**: Clear focus indicators
- **Semantic HTML**: Proper heading hierarchy
- **ARIA Labels**: Screen reader support

## Technical Highlights

### State Management
- **Zustand Stores**: 
  - `jobsStore`: Jobs, filters, pagination
  - `candidatesStore`: Candidates, search, filtering

### Performance
- **Optimistic Updates**: Immediate UI feedback
- **Error Rollback**: Revert on failure
- **Debounced Search**: 300ms debounce on filters
- **Lazy Loading**: Components loaded on demand

### Type Safety
- **TypeScript**: Full type coverage
- **Interface Definitions**: Shared types across application
- **Type Inference**: Leverages TypeScript's inference

### Code Organization
- **Component Structure**: Logical file organization
- **Separation of Concerns**: Store, API, components separated
- **Reusability**: Common components for similar features

## How to Run

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Development Server**:
   ```bash
   npm run dev
   ```

3. **Open Browser**: Navigate to http://localhost:3000

4. **Build for Production**:
   ```bash
   npm run build
   ```

## Navigation Flow

1. **Start**: Home page shows jobs board
2. **Jobs**: Browse, filter, create, edit jobs
3. **Job Detail**: Click job to see details and manage assessments
4. **Candidates**: Click "Candidates" nav to see Kanban board
5. **Candidate Detail**: Click candidate card to see profile
6. **Assessments**: Click "Manage Assessment" on job detail page

## Data Flow

1. **MSW Intercepts**: All API calls intercepted by MSW
2. **Seed Data**: 1000 candidates, 25 jobs, 3 assessments
3. **In-Memory Storage**: Jobs and candidates in memory (resets on reload)
4. **IndexedDB**: Assessments persist across reloads
5. **Optimistic Updates**: UI updates before API response

## Future Enhancements

- Real backend integration
- Email notifications
- Advanced analytics
- PDF export
- Real-time collaboration
- Mobile app
- Dark mode
- Advanced search
- Bulk operations
