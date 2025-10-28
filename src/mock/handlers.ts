import { http, HttpResponse, delay } from 'msw';
import { Job, Candidate, Assessment, ApiResponse } from '../types';
import { seedData } from './seedData';

let jobs: Job[] = seedData.jobs;
let candidates: Candidate[] = seedData.candidates;
let assessments: Assessment[] = seedData.assessments;

// Simulate network delay
const randomDelay = () => delay(Math.random() * 1000 + 200);

// Simulate occasional errors
const shouldError = () => Math.random() < 0.1;

export const handlers = [
  // Jobs endpoints
  http.get('/api/jobs', async ({ request }) => {
    await randomDelay();
    
    if (shouldError()) {
      return HttpResponse.json({ message: 'Server error' }, { status: 500 });
    }

    const url = new URL(request.url);
    const search = url.searchParams.get('search') || '';
    const status = url.searchParams.get('status') || '';
    const tags = url.searchParams.get('tags') || '';
    const page = parseInt(url.searchParams.get('page') || '1');
    const perPage = parseInt(url.searchParams.get('perPage') || '10');

    let filtered = jobs;

    if (search) {
      filtered = filtered.filter(job => 
        job.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (status) {
      filtered = filtered.filter(job => job.status === status);
    }

    if (tags) {
      const tagList = tags.split(',');
      filtered = filtered.filter(job => 
        tagList.some(tag => job.tags.includes(tag))
      );
    }

    const total = filtered.length;
    const start = (page - 1) * perPage;
    const end = start + perPage;
    const paginated = filtered.slice(start, end);

    return HttpResponse.json<ApiResponse<Job[]>>({
      data: paginated,
      meta: { total, page, perPage }
    });
  }),

  http.get('/api/jobs/:id', async ({ params }) => {
    await randomDelay();
    
    if (shouldError()) {
      return HttpResponse.json({ message: 'Server error' }, { status: 500 });
    }

    const job = jobs.find(j => j.id === params.id);
    if (!job) {
      return HttpResponse.json({ message: 'Not found' }, { status: 404 });
    }
    return HttpResponse.json({ data: job });
  }),

  http.post('/api/jobs', async ({ request }) => {
    await randomDelay();
    
    if (shouldError()) {
      return HttpResponse.json({ message: 'Server error' }, { status: 500 });
    }

    const body = await request.json() as Partial<Job>;
    const slug = body.title?.toLowerCase().replace(/\s+/g, '-') || '';
    
    if (jobs.some(j => j.slug === slug)) {
      return HttpResponse.json({ message: 'Slug already exists' }, { status: 400 });
    }

    const job: Job = {
      id: crypto.randomUUID(),
      title: body.title!,
      slug,
      status: body.status || 'active',
      tags: body.tags || [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      order: jobs.length
    };

    jobs.push(job);
    return HttpResponse.json({ data: job }, { status: 201 });
  }),

  http.put('/api/jobs/:id', async ({ params, request }) => {
    await randomDelay();
    
    if (shouldError()) {
      return HttpResponse.json({ message: 'Server error' }, { status: 500 });
    }

    const index = jobs.findIndex(j => j.id === params.id);
    if (index === -1) {
      return HttpResponse.json({ message: 'Not found' }, { status: 404 });
    }

    const body = await request.json() as Partial<Job>;
    const existing = jobs[index];
    
    let slug = body.slug || existing.slug;
    if (body.title && body.title !== existing.title) {
      slug = body.title.toLowerCase().replace(/\s+/g, '-');
      if (jobs.some(j => j.slug === slug && j.id !== params.id)) {
        return HttpResponse.json({ message: 'Slug already exists' }, { status: 400 });
      }
    }

    jobs[index] = {
      ...existing,
      ...body,
      slug,
      updatedAt: new Date().toISOString()
    };

    return HttpResponse.json({ data: jobs[index] });
  }),

  http.patch('/api/jobs/:id/archive', async ({ params }) => {
    await randomDelay();
    
    if (shouldError()) {
      return HttpResponse.json({ message: 'Server error' }, { status: 500 });
    }

    const job = jobs.find(j => j.id === params.id);
    if (!job) {
      return HttpResponse.json({ message: 'Not found' }, { status: 404 });
    }

    job.status = job.status === 'active' ? 'archived' : 'active';
    job.updatedAt = new Date().toISOString();

    return HttpResponse.json({ data: job });
  }),

  http.post('/api/jobs/reorder', async ({ request }) => {
    await randomDelay();
    
    if (shouldError()) {
      return HttpResponse.json({ message: 'Server error' }, { status: 500 });
    }

    const body = await request.json() as { ids: string[] };
    const orderMap = new Map(body.ids.map((id, index) => [id, index]));
    
    jobs = jobs.map(job => ({
      ...job,
      order: orderMap.get(job.id) ?? job.order
    })).sort((a, b) => a.order - b.order);

    return HttpResponse.json({ data: jobs });
  }),

  // Candidates endpoints
  http.get('/api/candidates', async ({ request }) => {
    await randomDelay();
    
    if (shouldError()) {
      return HttpResponse.json({ message: 'Server error' }, { status: 500 });
    }

    const url = new URL(request.url);
    const stage = url.searchParams.get('stage') || '';

    let filtered = candidates;

    if (stage) {
      filtered = filtered.filter(c => c.stage === stage);
    }

    return HttpResponse.json<ApiResponse<Candidate[]>>({
      data: filtered,
      meta: { total: filtered.length }
    });
  }),

  http.get('/api/candidates/:id', async ({ params }) => {
    await randomDelay();
    
    if (shouldError()) {
      return HttpResponse.json({ message: 'Server error' }, { status: 500 });
    }

    const candidate = candidates.find(c => c.id === params.id);
    if (!candidate) {
      return HttpResponse.json({ message: 'Not found' }, { status: 404 });
    }
    return HttpResponse.json({ data: candidate });
  }),

  http.put('/api/candidates/:id/stage', async ({ params, request }) => {
    await randomDelay();
    
    if (shouldError()) {
      return HttpResponse.json({ message: 'Server error' }, { status: 500 });
    }

    const candidate = candidates.find(c => c.id === params.id);
    if (!candidate) {
      return HttpResponse.json({ message: 'Not found' }, { status: 404 });
    }

    const body = await request.json() as { stage: string };
    const oldStage = candidate.stage;
    candidate.stage = body.stage as Candidate['stage'];
    candidate.updatedAt = new Date().toISOString();

    return HttpResponse.json({ 
      data: candidate,
      previousStage: oldStage
    });
  }),

  // Assessments endpoints
  http.get('/api/assessments', async () => {
    await randomDelay();
    
    if (shouldError()) {
      return HttpResponse.json({ message: 'Server error' }, { status: 500 });
    }

    return HttpResponse.json<ApiResponse<Assessment[]>>({
      data: assessments
    });
  }),

  http.get('/api/assessments/:id', async ({ params }) => {
    await randomDelay();
    
    if (shouldError()) {
      return HttpResponse.json({ message: 'Server error' }, { status: 500 });
    }

    const assessment = assessments.find(a => a.id === params.id);
    if (!assessment) {
      return HttpResponse.json({ message: 'Not found' }, { status: 404 });
    }
    return HttpResponse.json({ data: assessment });
  }),

  http.get('/api/assessments/job/:jobId', async ({ params }) => {
    await randomDelay();
    
    if (shouldError()) {
      return HttpResponse.json({ message: 'Server error' }, { status: 500 });
    }

    const assessment = assessments.find(a => a.jobId === params.jobId);
    if (!assessment) {
      return HttpResponse.json({ message: 'Not found' }, { status: 404 });
    }
    return HttpResponse.json({ data: assessment });
  }),
];
