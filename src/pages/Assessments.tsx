import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Assessment, Question } from '../types';
import { api } from '../lib/api';
import { db } from '../lib/db';
import QuestionBuilder from '../components/QuestionBuilder';
import AssessmentPreview from '../components/AssessmentPreview';

export default function Assessments() {
  const { jobId } = useParams();
  const [assessment, setAssessment] = useState<Assessment | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'builder' | 'preview'>('builder');

  useEffect(() => {
    loadAssessment();
  }, [jobId]);

  const loadAssessment = async () => {
    setLoading(true);
    try {
      const data = await api.getAssessmentByJob(jobId!);
      setAssessment(data);
    } catch (error) {
      console.error('Failed to load assessment:', error);
      // Create a new assessment if none exists
      setAssessment({
        id: crypto.randomUUID(),
        jobId: jobId!,
        title: 'New Assessment',
        sections: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!assessment) return;

    try {
      // Save to IndexedDB
      await db.assessments.put(assessment);
      
      // Save to mock API
      const updatedAssessment = { ...assessment, updatedAt: new Date().toISOString() };
      setAssessment(updatedAssessment);
      
      alert('Assessment saved successfully!');
    } catch (error) {
      console.error('Failed to save assessment:', error);
      alert('Failed to save assessment');
    }
  };

  const handleAddSection = () => {
    if (!assessment) return;

    const newSection = {
      id: crypto.randomUUID(),
      title: 'New Section',
      questions: [],
      order: assessment.sections.length,
    };

    setAssessment({
      ...assessment,
      sections: [...assessment.sections, newSection],
    });
  };

  const handleUpdateSection = (sectionId: string, updates: Partial<{ title: string }>) => {
    if (!assessment) return;

    setAssessment({
      ...assessment,
      sections: assessment.sections.map(section =>
        section.id === sectionId ? { ...section, ...updates } : section
      ),
    });
  };

  const handleAddQuestion = (sectionId: string) => {
    if (!assessment) return;

    const section = assessment.sections.find(s => s.id === sectionId);
    if (!section) return;

    const newQuestion: Question = {
      id: crypto.randomUUID(),
      type: 'short-text',
      title: 'New Question',
      required: false,
      order: section.questions.length,
    };

    setAssessment({
      ...assessment,
      sections: assessment.sections.map(s =>
        s.id === sectionId
          ? { ...s, questions: [...s.questions, newQuestion] }
          : s
      ),
    });
  };

  const handleUpdateQuestion = (sectionId: string, questionId: string, updates: Partial<Question>) => {
    if (!assessment) return;

    setAssessment({
      ...assessment,
      sections: assessment.sections.map(section =>
        section.id === sectionId
          ? {
              ...section,
              questions: section.questions.map(q =>
                q.id === questionId ? { ...q, ...updates } : q
              ),
            }
          : section
      ),
    });
  };

  const handleDeleteQuestion = (sectionId: string, questionId: string) => {
    if (!assessment) return;

    setAssessment({
      ...assessment,
      sections: assessment.sections.map(section =>
        section.id === sectionId
          ? {
              ...section,
              questions: section.questions.filter(q => q.id !== questionId),
            }
          : section
      ),
    });
  };

  if (loading || !assessment) {
    return <div>Loading...</div>;
  }

  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 600 }}>Assessment Builder</h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button
            onClick={() => setActiveTab(activeTab === 'builder' ? 'preview' : 'builder')}
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: '#f1f5f9',
              border: 'none',
              borderRadius: '0.5rem',
              cursor: 'pointer',
              fontWeight: 500,
            }}
          >
            {activeTab === 'builder' ? 'Preview' : 'Builder'}
          </button>
          <button
            onClick={handleSave}
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: '#10b981',
              color: 'white',
              border: 'none',
              borderRadius: '0.5rem',
              cursor: 'pointer',
              fontWeight: 500,
            }}
          >
            Save Assessment
          </button>
        </div>
      </div>

      {activeTab === 'builder' ? (
        <QuestionBuilder
          assessment={assessment}
          onUpdateAssessment={setAssessment}
          onAddSection={handleAddSection}
          onUpdateSection={handleUpdateSection}
          onAddQuestion={handleAddQuestion}
          onUpdateQuestion={handleUpdateQuestion}
          onDeleteQuestion={handleDeleteQuestion}
        />
      ) : (
        <AssessmentPreview assessment={assessment} />
      )}
    </div>
  );
}
