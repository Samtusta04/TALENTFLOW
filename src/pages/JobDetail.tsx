import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useJobsStore } from '../store/jobsStore';

export default function JobDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { selectedJob, fetchJob, archiveJob, loading } = useJobsStore();

  useEffect(() => {
    if (id) {
      fetchJob(id);
    }
  }, [id, fetchJob]);

  const handleArchive = async () => {
    if (id) {
      await archiveJob(id);
    }
  };

  if (loading || !selectedJob) {
    return <div>Loading...</div>;
  }

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      <button
        onClick={() => navigate('/')}
        style={{
          marginBottom: '1rem',
          padding: '0.5rem 1rem',
          backgroundColor: '#f1f5f9',
          border: 'none',
          borderRadius: '0.5rem',
          cursor: 'pointer',
        }}
      >
        ← Back to Jobs
      </button>

      <div style={{
        backgroundColor: 'white',
        borderRadius: '0.75rem',
        padding: '2rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 600 }}>
            {selectedJob.title}
          </h1>
          <span style={{
            padding: '0.5rem 1rem',
            borderRadius: '9999px',
            fontSize: '0.875rem',
            fontWeight: 500,
            backgroundColor: selectedJob.status === 'active' ? '#dcfce7' : '#fee2e2',
            color: selectedJob.status === 'active' ? '#166534' : '#991b1b',
          }}>
            {selectedJob.status}
          </span>
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ marginBottom: '0.5rem', fontWeight: 600 }}>Tags</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {selectedJob.tags.map(tag => (
              <span
                key={tag}
                style={{
                  padding: '0.5rem 1rem',
                  borderRadius: '0.5rem',
                  backgroundColor: '#f1f5f9',
                  color: '#475569',
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <p style={{ color: '#64748b', marginBottom: '0.5rem' }}>Created: {new Date(selectedJob.createdAt).toLocaleString()}</p>
          <p style={{ color: '#64748b' }}>Updated: {new Date(selectedJob.updatedAt).toLocaleString()}</p>
        </div>

        <div style={{ display: 'flex', gap: '1rem' }}>
          <button
            onClick={handleArchive}
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: selectedJob.status === 'active' ? '#f59e0b' : '#10b981',
              color: 'white',
              border: 'none',
              borderRadius: '0.5rem',
              cursor: 'pointer',
              fontWeight: 500,
            }}
          >
            {selectedJob.status === 'active' ? 'Archive' : 'Unarchive'}
          </button>
          <button
            onClick={() => navigate(`/assessments/${id}`)}
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: '#3b82f6',
              color: 'white',
              border: 'none',
              borderRadius: '0.5rem',
              cursor: 'pointer',
              fontWeight: 500,
            }}
          >
            Manage Assessment
          </button>
        </div>
      </div>
    </div>
  );
}
