import { Job, Candidate, Assessment, Question, Section } from '../types';

const jobTitles = [
  'Senior Software Engineer',
  'Product Manager',
  'UX Designer',
  'DevOps Engineer',
  'Data Scientist',
  'Frontend Developer',
  'Backend Developer',
  'Full Stack Engineer',
  'QA Engineer',
  'Mobile Developer',
  'Security Engineer',
  'Technical Writer',
  'Scrum Master',
  'Business Analyst',
  'Machine Learning Engineer',
  'Solution Architect',
  'Cloud Engineer',
  'Database Administrator',
  'Network Engineer',
  'Software Development Manager',
  'API Developer',
  'Blockchain Developer',
  'Test Automation Engineer',
  'Site Reliability Engineer',
  'Platform Engineer'
];

const tags = [
  'Remote', 'On-site', 'Hybrid', 'Full-time', 'Part-time',
  'JavaScript', 'TypeScript', 'Python', 'Java', 'React',
  'Node.js', 'AWS', 'Docker', 'Kubernetes', 'Agile'
];

const firstNames = [
  'Alex', 'Jordan', 'Sam', 'Taylor', 'Morgan', 'Casey', 'Avery', 'Riley',
  'Quinn', 'Dakota', 'Blake', 'Cameron', 'Devin', 'Drew', 'Hayden',
  'Jamie', 'Kelly', 'Leslie', 'Parker', 'Reese', 'Sage', 'Skyler'
];

const lastNames = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller',
  'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez',
  'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin',
  'Lee', 'Thompson', 'White', 'Harris', 'Sanchez'
];

function randomElement<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomElements<T>(arr: T[], count: number): T[] {
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

function generateSlug(title: string): string {
  return title.toLowerCase().replace(/\s+/g, '-');
}

function generateCandidateName(): string {
  return `${randomElement(firstNames)} ${randomElement(lastNames)}`;
}

function generateEmail(name: string): string {
  return `${name.toLowerCase().replace(/\s+/, '.')}@example.com`;
}

const stages: Candidate['stage'][] = ['applied', 'screen', 'tech', 'offer', 'hired', 'rejected'];

function createQuestion(id: string, order: number): Question {
  const types: Question['type'][] = ['single-choice', 'multi-choice', 'short-text', 'long-text', 'numeric', 'file-upload'];
  const type = randomElement(types);

  const question: Question = {
    id,
    type,
    title: `Question ${order}`,
    required: Math.random() > 0.3,
    order
  };

  if (type === 'single-choice' || type === 'multi-choice') {
    question.options = [`Option 1`, `Option 2`, `Option 3`, `Option 4`];
  }

  if (type === 'numeric') {
    question.min = 0;
    question.max = 100;
  }

  if (type === 'short-text') {
    question.maxLength = 100;
  }

  if (type === 'long-text') {
    question.maxLength = 500;
  }

  return question;
}

function createAssessment(id: string, jobId: string, title: string): Assessment {
  const sections: Section[] = [{
    id: crypto.randomUUID(),
    title: 'Section 1',
    order: 0,
    questions: Array.from({ length: 10 }, (_, i) => 
      createQuestion(crypto.randomUUID(), i)
    )
  }];

  return {
    id,
    jobId,
    title,
    sections,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
}

export const seedData = {
  jobs: jobTitles.map((title, index) => ({
    id: `job-${index + 1}`,
    title,
    slug: generateSlug(title),
    status: index < 20 ? 'active' as const : 'archived' as const,
    tags: randomElements(tags, Math.floor(Math.random() * 4) + 1),
    createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
    order: index
  })) as Job[],

  candidates: Array.from({ length: 1000 }, (_, index) => {
    const name = generateCandidateName();
    const jobId = `job-${Math.floor(Math.random() * 25) + 1}`;
    
    return {
      id: `candidate-${index + 1}`,
      name,
      email: generateEmail(name),
      jobId,
      stage: randomElement(stages),
      notes: [] as Candidate['notes'],
      createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date().toISOString()
    };
  }) as Candidate[],

  assessments: [
    createAssessment('assessment-1', 'job-1', 'Senior Software Engineer Assessment'),
    createAssessment('assessment-2', 'job-5', 'Data Scientist Assessment'),
    createAssessment('assessment-3', 'job-10', 'Frontend Developer Assessment')
  ] as Assessment[]
};
