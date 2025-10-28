import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCandidatesStore } from '../store/candidatesStore';

export default function CandidateProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { selectedCandidate, fetchCandidate, loading } = useCandidatesStore();
  const [noteText, setNoteText] = useState('');

  useEffect(() => {
    if (id) {
      fetchCandidate(id);
    }
  }, [id, fetchCandidate]);

  if (loading || !selectedCandidate) {
    return <div>Loading...</div>;
  }

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      <button
        onClick={() => navigate('/candidates')}
        style={{
          marginBottom: '1rem',
          padding: '0.5rem 1rem',
          backgroundColor: '#f1f5f9',
          border: 'none',
          borderRadius: '0.5rem',
          cursor: 'pointer',
        }}
      >
        ← Back to Candidates
      </button>

      <div style={{
        backgroundColor: 'white',
        borderRadius: '0.75rem',
        padding: '2rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        marginBottom: '2rem',
      }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 600, marginBottom: '0.5rem' }}>
          {selectedCandidate.name}
        </h1>
        <p style={{ color: '#64748b', marginBottom: '1rem' }}>
          {selectedCandidate.email}
        </p>
        <span style={{
          padding: '0.5rem 1rem',
          borderRadius: '9999px',
          fontSize: '0.875rem',
          fontWeight: 500,
          backgroundColor: '#dcfce7',
          color: '#166534',
        }}>
          Stage: {selectedCandidate.stage}
        </span>
      </div>

      <div style={{
        backgroundColor: 'white',
        borderRadius: '0.75rem',
        padding: '2rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        marginBottom: '2rem',
      }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem' }}>
          Timeline
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ 
            display: 'flex',
            alignItems: 'center',
            padding: '1rem',
            backgroundColor: '#f8fafc',
            borderRadius: '0.5rem',
          }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981', marginRight: '1rem' }} />
            <div>
              <p style={{ fontWeight: 500, marginBottom: '0.25rem' }}>
                Current stage: {selectedCandidate.stage}
              </p>
              <p style={{ fontSize: '0.875rem', color: '#64748b' }}>
                Updated: {new Date(selectedCandidate.updatedAt).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div style={{
        backgroundColor: 'white',
        borderRadius: '0.75rem',
        padding: '2rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
      }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem' }}>
          Notes
        </h2>

        <div style={{ marginBottom: '1rem' }}>
          <textarea
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            placeholder="Add a note..."
            style={{
              width: '100%',
              minHeight: '100px',
              padding: '0.75rem',
              border: '1px solid #e2e8f0',
              borderRadius: '0.5rem',
              fontSize: '1rem',
              fontFamily: 'inherit',
            }}
          />
          <button
            onClick={() => {
              // TODO: Add note functionality
              setNoteText('');
            }}
            style={{
              marginTop: '0.5rem',
              padding: '0.5rem 1rem',
              backgroundColor: '#3b82f6',
              color: 'white',
              border: 'none',
              borderRadius: '0.5rem',
              cursor: 'pointer',
              fontSize: '0.875rem',
              fontWeight: 500,
            }}
          >
            Add Note
          </button>
        </div>

        {selectedCandidate.notes.length === 0 ? (
          <p style={{ color: '#64748b', textAlign: 'center', padding: '2rem' }}>
            No notes yet
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {selectedCandidate.notes.map(note => (
              <div
                key={note.id}
                style={{
                  padding: '1rem',
                  backgroundColor: '#f8fafc',
                  borderRadius: '0.5rem',
                }}
              >
                <p style={{ marginBottom: '0.5rem' }}>{note.content}</p>
                <p style={{ fontSize: '0.875rem', color: '#64748b' }}>
                  {note.author} - {new Date(note.createdAt).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
