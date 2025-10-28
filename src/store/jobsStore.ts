import { create } from 'zustand';
import { Job } from '../types';
import { api } from '../lib/api';

interface JobsState {
  jobs: Job[];
  selectedJob: Job | null;
  loading: boolean;
  error: string | null;
  filters: {
    search: string;
    status: string;
    tags: string;
  };
  pagination: {
    page: number;
    perPage: number;
    total: number;
  };
  
  fetchJobs: () => Promise<void>;
  fetchJob: (id: string) => Promise<void>;
  createJob: (job: Partial<Job>) => Promise<void>;
  updateJob: (id: string, job: Partial<Job>) => Promise<void>;
  archiveJob: (id: string) => Promise<void>;
  reorderJobs: (ids: string[]) => Promise<void>;
  setFilters: (filters: Partial<JobsState['filters']>) => void;
  setPage: (page: number) => void;
}

export const useJobsStore = create<JobsState>((set, get) => ({
  jobs: [],
  selectedJob: null,
  loading: false,
  error: null,
  filters: {
    search: '',
    status: '',
    tags: '',
  },
  pagination: {
    page: 1,
    perPage: 10,
    total: 0,
  },

  fetchJobs: async () => {
    set({ loading: true, error: null });
    try {
      const state = get();
      const response = await api.getJobs({
        search: state.filters.search || undefined,
        status: state.filters.status || undefined,
        tags: state.filters.tags || undefined,
        page: state.pagination.page,
        perPage: state.pagination.perPage,
      });
      const jobs = response.data;
      set({ 
        jobs, 
        pagination: { ...state.pagination, total: response.meta?.total || jobs.length } 
      });
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to fetch jobs',
        loading: false 
      });
    } finally {
      set({ loading: false });
    }
  },

  fetchJob: async (id: string) => {
    set({ loading: true, error: null });
    try {
      const job = await api.getJob(id);
      set({ selectedJob: job, loading: false });
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to fetch job',
        loading: false 
      });
    }
  },

  createJob: async (job: Partial<Job>) => {
    set({ loading: true, error: null });
    try {
      const newJob = await api.createJob(job);
      set(state => ({ 
        jobs: [...state.jobs, newJob],
        loading: false 
      }));
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to create job',
        loading: false 
      });
      throw error;
    }
  },

  updateJob: async (id: string, job: Partial<Job>) => {
    set({ loading: true, error: null });
    try {
      const updatedJob = await api.updateJob(id, job);
      set(state => ({
        jobs: state.jobs.map(j => j.id === id ? updatedJob : j),
        selectedJob: state.selectedJob?.id === id ? updatedJob : state.selectedJob,
        loading: false
      }));
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to update job',
        loading: false 
      });
      throw error;
    }
  },

  archiveJob: async (id: string) => {
    set({ loading: true, error: null });
    try {
      const updatedJob = await api.archiveJob(id);
      set(state => ({
        jobs: state.jobs.map(j => j.id === id ? updatedJob : j),
        selectedJob: state.selectedJob?.id === id ? updatedJob : state.selectedJob,
        loading: false
      }));
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to archive job',
        loading: false 
      });
      throw error;
    }
  },

  reorderJobs: async (ids: string[]) => {
    const oldJobs = get().jobs;
    
    // Optimistic update
    const reorderedJobs = [...oldJobs].sort((a, b) => {
      const aIndex = ids.indexOf(a.id);
      const bIndex = ids.indexOf(b.id);
      return aIndex - bIndex;
    });
    
    set({ jobs: reorderedJobs });

    try {
      const jobs = await api.reorderJobs(ids);
      set({ jobs });
    } catch (error) {
      // Rollback on error
      set({ jobs: oldJobs });
      set({ 
        error: error instanceof Error ? error.message : 'Failed to reorder jobs'
      });
    }
  },

  setFilters: (filters) => {
    set(state => ({ filters: { ...state.filters, ...filters } }));
  },

  setPage: (page: number) => {
    set(state => ({ pagination: { ...state.pagination, page } }));
  },
}));
