import Dexie, { Table } from 'dexie';
import { Assessment, AssessmentResponse } from '../types';

export class TalentFlowDB extends Dexie {
  assessments!: Table<Assessment>;
  responses!: Table<AssessmentResponse>;

  constructor() {
    super('TalentFlowDB');
    
    this.version(1).stores({
      assessments: 'id, jobId',
      responses: 'id, assessmentId, candidateId'
    });
  }
}

export const db = new TalentFlowDB();
