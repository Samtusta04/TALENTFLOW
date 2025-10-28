# TALENTFLOW - Mini Hiring Platform

A comprehensive React-based hiring platform featuring job management, candidate tracking, and assessment building capabilities.

## Features

### Jobs Management
- **Jobs Board**: Display all jobs with server-like pagination
- **Filtering**: Filter by title, status (active/archived), and tags
- **Create & Edit Jobs**: Full CRUD operations with form validation
- **Archive/Unarchive**: Toggle job status with a single click
- **Drag-and-Drop Reordering**: Reorder jobs with optimistic UI updates
- **Deep Linking**: Navigate to individual job detail pages

### Candidates Management
- **Virtualized List**: Efficiently display 1000+ candidates
- **Client-Side Search**: Search by name or email in real-time
- **Stage Filtering**: Filter candidates by their current stage
- **Kanban Board**: Visual board with drag-and-drop between stages
- **Candidate Profile**: Individual candidate pages with timeline
- **Notes**: Add notes with mention support

### Assessments
- **Assessment Builder**: Create custom assessments per job
- **Multiple Question Types**:
  - Single choice
  - Multiple choice
  - Short text
  - Long text
  - Numeric (with range validation)
  - File upload (stub)
- **Live Preview**: See how the assessment will look to candidates
- **Form Validation**: Required fields, numeric ranges, max length, conditional questions
- **Local Persistence**: Save assessments using IndexedDB (Dexie)

## Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development and building
- **React Router** for navigation
- **Zustand** for state management
- **MSW (Mock Service Worker)** for API mocking
- **React Beautiful DnD** for drag-and-drop functionality
- **@tanstack/react-virtual** for list virtualization
- **Dexie** for IndexedDB persistence
- **Faker.js** for generating seed data

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd TALENTFLOW
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

### Deploy

The app can be deployed to any static hosting service:

- **Vercel**: Connect your GitHub repo and deploy automatically
- **Netlify**: Drag and drop the `dist` folder or connect Git
- **GitHub Pages**: Use GitHub Actions to deploy on push
- **AWS S3 + CloudFront**: Upload `dist` to S3 bucket
- **Azure Static Web Apps**: Use Azure CLI or portal

**Live Demo Links:**
- Deploy with one click to [Vercel](https://vercel.com)
- Or [Netlify](https://netlify.com)

## Architecture

### State Management
Using **Zustand** for a lightweight, performant state management solution:
- `jobsStore`: Manages jobs, filters, and pagination
- `candidatesStore`: Handles candidates, search, and filtering

### API Mocking
**MSW (Mock Service Worker)** simulates a REST API:
- Artificial latency: 200-1200ms
- Occasional 500 errors on write operations (10% chance)
- Full CRUD operations for all resources

### Data Persistence
- **IndexedDB** (via Dexie) for assessments and responses
- Mock API for jobs and candidates (in-memory)
- Optimistic UI updates with rollback on error

## Project Structure

```
src/
├── components/       # Reusable UI components
├── pages/            # Route components
├── store/            # Zustand stores
├── lib/              # Utilities (API, DB)
├── mock/             # MSW handlers and seed data
├── types/            # TypeScript type definitions
└── main.tsx          # App entry point
```

## Known Issues & Limitations

1. **File Upload**: Stub implementation - doesn't actually upload files
2. **Notes with Mentions**: Basic implementation - full mention suggestions not implemented
3. **Assessment Conditional Logic**: Supported in data model but not fully implemented in preview
4. **Virtualized Candidates List**: Implemented in board but not on candidates page
5. **Persistence**: Only assessments persist to IndexedDB - jobs and candidates are in-memory

## Technical Decisions

### Why Zustand over Redux?
- Simpler API, less boilerplate
- Better TypeScript support
- Sufficient for this application's complexity

### Why MSW over MirageJS?
- More modern API simulation
- Better support for modern frameworks
- Easier to integrate with Vite

### Why Dexie over vanilla IndexedDB?
- Much simpler API
- Excellent TypeScript support
- Built-in querying capabilities

### Why React Beautiful DnD?
- Industry standard for drag-and-drop
- Good accessibility support
- Smooth animations

## Future Enhancements

- [ ] Add candidate timeline with full history
- [ ] Implement full mention system for notes
- [ ] Add assessment analytics
- [ ] Email notifications
- [ ] Export functionality (CSV, PDF)
- [ ] Advanced search with filters
- [ ] Dark mode support
- [ ] Mobile responsive improvements
- [ ] Real backend integration

## Contributing

This is a showcase project. Feel free to fork and extend for your own hiring needs!

## License

MIT
