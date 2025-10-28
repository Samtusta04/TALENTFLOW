export interface Job {
  id: string;
  title: string;
  slug: string;
  status: 'active' | 'archived';
  tags: string[];
  createdAt: string;
  updatedAt: string;
  order: number;
}

export interface Candidate {
  id: string;
  name: string;
  email: string;
  jobId: string;
  stage: 'applied' | 'screen' | 'tech' | 'offer' | 'hired' | 'rejected';
  notes: Note[];
  createdAt: string;
  updatedAt: string;
}

export interface Note {
  id: string;
  content: string;
  author: string;
  createdAt: string;
  mentions: string[];
}

export interface StatusChange {
  id: string;
  candidateId: string;
  fromStage: string;
  toStage: string;
  createdAt: string;
  userId: string;
}

export type QuestionType = 'single-choice' | 'multi-choice' | 'short-text' | 'long-text' | 'numeric' | 'file-upload';

export interface Assessment {
  id: string;
  jobId: string;
  title: string;
  sections: Section[];
  createdAt: string;
  updatedAt: string;
}

export interface Section {
  id: string;
  title: string;
  questions: Question[];
  order: number;
}

export interface Question {
  id: string;
  type: QuestionType;
  title: string;
  required: boolean;
  order: number;
  options?: string[]; // for single-choice, multi-choice
  min?: number; // for numeric
  max?: number; // for numeric
  maxLength?: number; // for text fields
  conditional?: ConditionalRule;
}

export interface ConditionalRule {
  dependsOn: string; // question id
  condition: string; // e.g., "equals", "contains"
  value: string | number;
}

export interface AssessmentResponse {
  id: string;
  assessmentId: string;
  candidateId: string;
  responses: Record<string, any>;
  submittedAt: string;
}

export interface ApiResponse<T> {
  data: T;
  meta?: {
    total?: number;
    page?: number;
    perPage?: number;
  };
}

export interface ApiError {
  message: string;
  status: number;
}
