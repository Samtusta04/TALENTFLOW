import { Assessment, Question, QuestionType } from '../types';

interface QuestionBuilderProps {
  assessment: Assessment;
  onUpdateAssessment: (assessment: Assessment) => void;
  onAddSection: () => void;
  onUpdateSection: (id: string, updates: Partial<{ title: string }>) => void;
  onAddQuestion: (sectionId: string) => void;
  onUpdateQuestion: (sectionId: string, questionId: string, updates: Partial<Question>) => void;
  onDeleteQuestion: (sectionId: string, questionId: string) => void;
}

const QUESTION_TYPES: Array<{ value: QuestionType; label: string }> = [
  { value: 'short-text', label: 'Short Text' },
  { value: 'long-text', label: 'Long Text' },
  { value: 'single-choice', label: 'Single Choice' },
  { value: 'multi-choice', label: 'Multiple Choice' },
  { value: 'numeric', label: 'Numeric' },
  { value: 'file-upload', label: 'File Upload' },
];

export default function QuestionBuilder({
  assessment,
  onUpdateSection,
  onAddSection,
  onAddQuestion,
  onUpdateQuestion,
  onDeleteQuestion,
}: QuestionBuilderProps) {
  return (
    <div>
      {assessment.sections.map((section) => (
        <div
          key={section.id}
          style={{
            backgroundColor: 'white',
            borderRadius: '0.75rem',
            padding: '1.5rem',
            marginBottom: '1.5rem',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          }}
        >
          <div style={{ marginBottom: '1rem' }}>
            <input
              type="text"
              value={section.title}
              onChange={(e) => onUpdateSection(section.id, { title: e.target.value })}
              placeholder="Section title"
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #e2e8f0',
                borderRadius: '0.5rem',
                fontSize: '1rem',
                fontWeight: 600,
              }}
            />
          </div>

          {section.questions.map((question) => (
            <div
              key={question.id}
              style={{
                border: '1px solid #e2e8f0',
                borderRadius: '0.5rem',
                padding: '1rem',
                marginBottom: '1rem',
              }}
            >
              <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{ flex: 1 }}>
                  <input
                    type="text"
                    value={question.title}
                    onChange={(e) =>
                      onUpdateQuestion(section.id, question.id, { title: e.target.value })
                    }
                    placeholder="Question title"
                    style={{
                      width: '100%',
                      padding: '0.5rem',
                      border: '1px solid #e2e8f0',
                      borderRadius: '0.375rem',
                      fontSize: '0.875rem',
                    }}
                  />
                </div>
                <select
                  value={question.type}
                  onChange={(e) =>
                    onUpdateQuestion(section.id, question.id, {
                      type: e.target.value as QuestionType,
                    })
                  }
                  style={{
                    padding: '0.5rem',
                    border: '1px solid #e2e8f0',
                    borderRadius: '0.375rem',
                    fontSize: '0.875rem',
                  }}
                >
                  {QUESTION_TYPES.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <input
                    type="checkbox"
                    checked={question.required}
                    onChange={(e) =>
                      onUpdateQuestion(section.id, question.id, { required: e.target.checked })
                    }
                  />
                  Required
                </label>
                <button
                  onClick={() => onDeleteQuestion(section.id, question.id)}
                  style={{
                    padding: '0.5rem 1rem',
                    backgroundColor: '#fee2e2',
                    color: '#991b1b',
                    border: 'none',
                    borderRadius: '0.375rem',
                    cursor: 'pointer',
                    fontSize: '0.875rem',
                  }}
                >
                  Delete
                </button>
              </div>

              {(question.type === 'single-choice' || question.type === 'multi-choice') && (
                <div style={{ marginTop: '0.5rem' }}>
                  <label style={{ fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem', display: 'block' }}>
                    Options (one per line):
                  </label>
                  <textarea
                    value={question.options?.join('\n') || ''}
                    onChange={(e) =>
                      onUpdateQuestion(section.id, question.id, {
                        options: e.target.value.split('\n').filter(Boolean),
                      })
                    }
                    rows={3}
                    style={{
                      width: '100%',
                      padding: '0.5rem',
                      border: '1px solid #e2e8f0',
                      borderRadius: '0.375rem',
                      fontSize: '0.875rem',
                    }}
                  />
                </div>
              )}

              {question.type === 'numeric' && (
                <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
                  <input
                    type="number"
                    placeholder="Min"
                    value={question.min || ''}
                    onChange={(e) =>
                      onUpdateQuestion(section.id, question.id, {
                        min: e.target.value ? parseInt(e.target.value) : undefined,
                      })
                    }
                    style={{
                      width: '100px',
                      padding: '0.5rem',
                      border: '1px solid #e2e8f0',
                      borderRadius: '0.375rem',
                      fontSize: '0.875rem',
                    }}
                  />
                  <input
                    type="number"
                    placeholder="Max"
                    value={question.max || ''}
                    onChange={(e) =>
                      onUpdateQuestion(section.id, question.id, {
                        max: e.target.value ? parseInt(e.target.value) : undefined,
                      })
                    }
                    style={{
                      width: '100px',
                      padding: '0.5rem',
                      border: '1px solid #e2e8f0',
                      borderRadius: '0.375rem',
                      fontSize: '0.875rem',
                    }}
                  />
                </div>
              )}

              {question.type === 'file-upload' && (
                <p style={{ fontSize: '0.875rem', color: '#64748b', marginTop: '0.5rem' }}>
                  File upload (stub implementation)
                </p>
              )}
            </div>
          ))}

          <button
            onClick={() => onAddQuestion(section.id)}
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: '#f1f5f9',
              border: 'none',
              borderRadius: '0.5rem',
              cursor: 'pointer',
              fontSize: '0.875rem',
              fontWeight: 500,
            }}
          >
            + Add Question
          </button>
        </div>
      ))}

      <button
        onClick={onAddSection}
        style={{
          padding: '1rem 2rem',
          backgroundColor: '#3b82f6',
          color: 'white',
          border: 'none',
          borderRadius: '0.75rem',
          cursor: 'pointer',
          fontSize: '1rem',
          fontWeight: 500,
        }}
      >
        + Add Section
      </button>
    </div>
  );
}
