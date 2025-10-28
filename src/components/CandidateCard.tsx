import { useNavigate } from 'react-router-dom';
import { Candidate } from '../types';

interface CandidateCardProps {
  candidate: Candidate;
}

export default function CandidateCard({ candidate }: CandidateCardProps) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/candidates/${candidate.id}`)}
      style={{
        backgroundColor: 'white',
        padding: '1rem',
        borderRadius: '0.5rem',
        marginBottom: '0.5rem',
        boxShadow: '0 1px 2px rgba(0,0,0,0.1)',
        cursor: 'pointer',
        transition: 'transform 0.2s',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-2px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      <h4 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.5rem', color: '#1e293b' }}>
        {candidate.name}
      </h4>
      <p style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '0.5rem' }}>
        {candidate.email}
      </p>
      {candidate.notes.length > 0 && (
        <p style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
          {candidate.notes.length} note(s)
        </p>
      )}
    </div>
  );
}
