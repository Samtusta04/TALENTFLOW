import { useState } from 'react';
import { Assessment, Question } from '../types';

interface AssessmentPreviewProps {
  assessment: Assessment;
}

export default function AssessmentPreview({ assessment }: AssessmentPreviewProps) {
  const [responses, setResponses] = useState<Record<string, any>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Assessment submitted! (Responses would be saved to IndexedDB)');
  };

  const renderQuestion = (question: Question) => {
    const questionId = question.id;
    const response = responses[questionId] || '';

    const handleChange = (value: any) => {
      setResponses((prev) => ({ ...prev, [questionId]: value }));
    };

    switch (question.type) {
      case 'short-text':
      case 'long-text':
        return (
          <textarea
            value={response}
            onChange={(e) => handleChange(e.target.value)}
            required={question.required}
            maxLength={question.maxLength}
            rows={question.type === 'long-text' ? 5 : 1}
            style={{
              width: '100%',
              padding: '0.75rem',
              border: '1px solid #e2e8f0',
              borderRadius: '0.5rem',
              fontSize: '1rem',
            }}
          />
        );

      case 'single-choice':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {question.options?.map((option, index) => (
              <label key={index} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <input
                  type="radio"
                  name={questionId}
                  value={option}
                  checked={response === option}
                  onChange={(e) => handleChange(e.target.value)}
                  required={question.required}
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
        );

      case 'multi-choice':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {question.options?.map((option, index) => (
              <label key={index} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <input
                  type="checkbox"
                  checked={(response as string[] || []).includes(option)}
                  onChange={(e) => {
                    const current = (response as string[] || []);
                    if (e.target.checked) {
                      handleChange([...current, option]);
                    } else {
                      handleChange(current.filter((v) => v !== option));
                    }
                  }}
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
        );

      case 'numeric':
        return (
          <input
            type="number"
            value={response}
            onChange={(e) => handleChange(e.target.value ? parseInt(e.target.value) : '')}
            required={question.required}
            min={question.min}
            max={question.max}
            style={{
              width: '200px',
              padding: '0.75rem',
              border: '1px solid #e2e8f0',
              borderRadius: '0.5rem',
              fontSize: '1rem',
            }}
          />
        );

      case 'file-upload':
        return (
          <input
            type="file"
            disabled
            style={{
              padding: '0.75rem',
              border: '1px solid #e2e8f0',
              borderRadius: '0.5rem',
              fontSize: '1rem',
            }}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
      <div>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1.5rem' }}>
          Assessment Preview
        </h2>
        <form onSubmit={handleSubmit}>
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
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>
                {section.title}
              </h3>

              {section.questions.map((question) => (
                <div key={question.id} style={{ marginBottom: '1.5rem' }}>
                  <label
                    style={{
                      display: 'block',
                      marginBottom: '0.5rem',
                      fontWeight: 500,
                      fontSize: '1rem',
                    }}
                  >
                    {question.title}
                    {question.required && <span style={{ color: '#dc2626' }}>*</span>}
                  </label>
                  {renderQuestion(question)}
                  {question.maxLength && (
                    <p style={{ fontSize: '0.875rem', color: '#64748b', marginTop: '0.25rem' }}>
                      Max {question.maxLength} characters
                    </p>
                  )}
                </div>
              ))}
            </div>
          ))}

          <button
            type="submit"
            style={{
              width: '100%',
              padding: '1rem',
              backgroundColor: '#10b981',
              color: 'white',
              border: 'none',
              borderRadius: '0.75rem',
              fontSize: '1rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Submit Assessment
          </button>
        </form>
      </div>

      <div>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1.5rem' }}>
          JSON Output
        </h2>
        <pre
          style={{
            backgroundColor: '#f8fafc',
            padding: '1.5rem',
            borderRadius: '0.75rem',
            fontSize: '0.875rem',
            overflow: 'auto',
            maxHeight: '600px',
          }}
        >
          {JSON.stringify(assessment, null, 2)}
        </pre>
      </div>
    </div>
  );
}
