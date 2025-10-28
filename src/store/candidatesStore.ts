import { create } from 'zustand';
import { Candidate } from '../types';
import { api } from '../lib/api';

interface CandidatesState {
  candidates: Candidate[];
  selectedCandidate: Candidate | null;
  loading: boolean;
  error: string | null;
  searchQuery: string;
  filterStage: string;
  
  fetchCandidates: (stage?: string) => Promise<void>;
  fetchCandidate: (id: string) => Promise<void>;
  updateCandidateStage: (id: string, stage: Candidate['stage']) => Promise<void>;
  setSearchQuery: (query: string) => void;
  setFilterStage: (stage: string) => void;
}

export const useCandidatesStore = create<CandidatesState>((set) => ({
  candidates: [],
  selectedCandidate: null,
  loading: false,
  error: null,
  searchQuery: '',
  filterStage: '',

  fetchCandidates: async (stage?: string) => {
    set({ loading: true, error: null });
    try {
      const candidates = await api.getCandidates({ stage: stage || undefined });
      set({ candidates, loading: false });
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to fetch candidates',
        loading: false 
      });
    }
  },

  fetchCandidate: async (id: string) => {
    set({ loading: true, error: null });
    try {
      const candidate = await api.getCandidate(id);
      set({ selectedCandidate: candidate, loading: false });
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to fetch candidate',
        loading: false 
      });
    }
  },

  updateCandidateStage: async (id: string, stage: Candidate['stage']) => {
    set({ loading: true, error: null });
    try {
      const updatedCandidate = await api.updateCandidateStage(id, stage);
      set(state => ({
        candidates: state.candidates.map(c => c.id === id ? updatedCandidate : c),
        selectedCandidate: state.selectedCandidate?.id === id ? updatedCandidate : state.selectedCandidate,
        loading: false
      }));
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to update candidate',
        loading: false 
      });
    }
  },

  setSearchQuery: (query: string) => {
    set({ searchQuery: query });
  },

  setFilterStage: (stage: string) => {
    set({ filterStage: stage });
  },
}));
