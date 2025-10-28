# TALENTFLOW API Documentation

## Base URL

Development: `http://localhost:3000`
Mock API: `/api`

## Endpoints

### Jobs

#### List Jobs
```
GET /api/jobs
```

**Query Parameters:**
- `search` (optional): Filter by title
- `status` (optional): Filter by status (active|archived)
- `tags` (optional): Comma-separated tags
- `page` (optional): Page number (default: 1)
- `perPage` (optional): Items per page (default: 10)

**Response:**
```json
{
  "data": [
    {
      "id": "job-1",
      "title": "Senior Software Engineer",
      "slug": "senior-software-engineer",
      "status": "active",
      "tags": ["React", "Remote", "Full-time"],
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z",
      "order": 0
    }
  ],
  "meta": {
    "total": 25,
    "page": 1,
    "perPage": 10
  }
}
```

#### Get Job
```
GET /api/jobs/:id
```

**Response:**
```json
{
  "data": {
    "id": "job-1",
    "title": "Senior Software Engineer",
    "slug": "senior-software-engineer",
    "status": "active",
    "tags": ["React", "Remote"],
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z",
    "order": 0
  }
}
```

#### Create Job
```
POST /api/jobs
```

**Request Body:**
```json
{
  "title": "Frontend Developer",
  "tags": ["React", "TypeScript"],
  "status": "active"
}
```

**Response:**
```json
{
  "data": {
    "id": "job-26",
    "title": "Frontend Developer",
    "slug": "frontend-developer",
    "status": "active",
    "tags": ["React", "TypeScript"],
    "createdAt": "2024-12-19T...",
    "updatedAt": "2024-12-19T...",
    "order": 25
  }
}
```

#### Update Job
```
PUT /api/jobs/:id
```

**Request Body:**
```json
{
  "title": "Updated Title",
  "tags": ["React", "Updated"]
}
```

**Response:**
```json
{
  "data": {
    "id": "job-1",
    "title": "Updated Title",
    "slug": "updated-title",
    "status": "active",
    "tags": ["React", "Updated"],
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-12-19T...",
    "order": 0
  }
}
```

#### Archive/Unarchive Job
```
PATCH /api/jobs/:id/archive
```

**Response:**
```json
{
  "data": {
    "id": "job-1",
    "status": "archived",
    ...
  }
}
```

#### Reorder Jobs
```
POST /api/jobs/reorder
```

**Request Body:**
```json
{
  "ids": ["job-1", "job-2", "job-3"]
}
```

**Response:**
```json
{
  "data": [
    { "id": "job-1", "order": 0, ... },
    { "id": "job-2", "order": 1, ... },
    { "id": "job-3", "order": 2, ... }
  ]
}
```

### Candidates

#### List Candidates
```
GET /api/candidates
```

**Query Parameters:**
- `stage` (optional): Filter by stage (applied|screen|tech|offer|hired|rejected)

**Response:**
```json
{
  "data": [
    {
      "id": "candidate-1",
      "name": "John Doe",
      "email": "john.doe@example.com",
      "jobId": "job-1",
      "stage": "applied",
      "notes": [],
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "meta": {
    "total": 1000
  }
}
```

#### Get Candidate
```
GET /api/candidates/:id
```

**Response:**
```json
{
  "data": {
    "id": "candidate-1",
    "name": "John Doe",
    "email": "john.doe@example.com",
    "jobId": "job-1",
    "stage": "applied",
    "notes": [],
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

#### Update Candidate Stage
```
PUT /api/candidates/:id/stage
```

**Request Body:**
```json
{
  "stage": "tech"
}
```

**Response:**
```json
{
  "data": {
    "id": "candidate-1",
    "stage": "tech",
    ...
  },
  "previousStage": "screen"
}
```

### Assessments

#### List Assessments
```
GET /api/assessments
```

**Response:**
```json
{
  "data": [
    {
      "id": "assessment-1",
      "jobId": "job-1",
      "title": "Senior Software Engineer Assessment",
      "sections": [
        {
          "id": "section-1",
          "title": "Section 1",
          "order": 0,
          "questions": [...]
        }
      ],
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

#### Get Assessment
```
GET /api/assessments/:id
```

#### Get Assessment by Job
```
GET /api/assessments/job/:jobId
```

## Error Responses

### 500 Error (Server Error)
Occurs ~10% of the time on write operations.

**Response:**
```json
{
  "message": "Server error"
}
```

### 400 Error (Bad Request)
Occurs when validation fails (e.g., duplicate slug).

**Response:**
```json
{
  "message": "Slug already exists"
}
```

### 404 Error (Not Found)
Occurs when resource doesn't exist.

**Response:**
```json
{
  "message": "Not found"
}
```

## Network Simulation

- **Latency**: 200-1200ms random delay
- **Error Rate**: 10% on write operations
- **Method**: GET requests are always successful
- **Failure**: Write operations (POST, PUT, PATCH) may fail

## Seed Data

### Jobs (25 items)
- Various job titles
- Mix of active/archived status
- Random tags (3-4 per job)

### Candidates (1000 items)
- Random names and emails
- Assigned to random jobs
- Random stages

### Assessments (3 items)
- One per first 3 jobs
- 10 questions each
- Various question types

## Notes

- All timestamps are in ISO 8601 format
- Slug generation is automatic (title → lowercase → hyphens)
- Candidate stage updates are tracked
- Assessment persistence is via IndexedDB (not mock API)
- All data resets on page reload (except assessments in IndexedDB)
