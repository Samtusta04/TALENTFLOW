import { Job, Candidate, Assessment, ApiResponse } from '../types';

const API_URL = '/api';

async function apiCall<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
    },
    ...options,
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'API request failed');
  }

  const data = await response.json();
  return data.data;
}

export const api = {
  // Jobs
  getJobs: async (params?: {
    search?: string;
    status?: string;
    tags?: string;
    page?: number;
    perPage?: number;
  }): Promise<ApiResponse<Job[]>> => {
    const query = new URLSearchParams();
    if (params?.search) query.append('search', params.search);
    if (params?.status) query.append('status', params.status);
    if (params?.tags) query.append('tags', params.tags);
    if (params?.page) query.append('page', params.page.toString());
    if (params?.perPage) query.append('perPage', params.perPage.toString());
    
    return fetch(`${API_URL}/jobs?${query.toString()}`)
      .then(res => res.json()) as Promise<ApiResponse<Job[]>>;
  },

  getJob: async (id: string): Promise<Job> => {
    return apiCall<Job>(`/jobs/${id}`);
  },

  createJob: async (job: Partial<Job>): Promise<Job> => {
    return apiCall<Job>('/jobs', {
      method: 'POST',
      body: JSON.stringify(job),
    });
  },

  updateJob: async (id: string, job: Partial<Job>): Promise<Job> => {
    return apiCall<Job>(`/jobs/${id}`, {
      method: 'PUT',
      body: JSON.stringify(job),
    });
  },

  archiveJob: async (id: string): Promise<Job> => {
    return apiCall<Job>(`/jobs/${id}/archive`, {
      method: 'PATCH',
    });
  },

  reorderJobs: async (ids: string[]): Promise<Job[]> => {
    return apiCall<Job[]>('/jobs/reorder', {
      method: 'POST',
      body: JSON.stringify({ ids }),
    });
  },

  // Candidates
  getCandidates: async (params?: {
    stage?: string;
  }): Promise<Candidate[]> => {
    const query = new URLSearchParams();
    if (params?.stage) query.append('stage', params.stage);
    
    return apiCall<Candidate[]>(`/candidates?${query.toString()}`);
  },

  getCandidate: async (id: string): Promise<Candidate> => {
    return apiCall<Candidate>(`/candidates/${id}`);
  },

  updateCandidateStage: async (
    id: string,
    stage: Candidate['stage']
  ): Promise<Candidate> => {
    return apiCall<Candidate>(`/candidates/${id}/stage`, {
      method: 'PUT',
      body: JSON.stringify({ stage }),
    });
  },

  // Assessments
  getAssessments: async (): Promise<Assessment[]> => {
    return apiCall<Assessment[]>('/assessments');
  },

  getAssessment: async (id: string): Promise<Assessment> => {
    return apiCall<Assessment>(`/assessments/${id}`);
  },

  getAssessmentByJob: async (jobId: string): Promise<Assessment> => {
    return apiCall<Assessment>(`/assessments/job/${jobId}`);
  },
};
