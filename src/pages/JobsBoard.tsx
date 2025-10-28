import { useEffect } from 'react';
import { useJobsStore } from '../store/jobsStore';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Job } from '../types';
import JobCard from '../components/JobCard';
import JobModal from '../components/JobModal';
import FilterPanel from '../components/FilterPanel';
import './JobsBoard.css';

export default function JobsBoard() {
  const { jobs, loading, fetchJobs, setFilters, setPage, pagination, filters } = useJobsStore();
  const [showModal, setShowModal] = useState(false);
  const [editingJob, setEditingJob] = useState<Job | null>(null);
  const navigate = useNavigate();

  // Load jobs when filters or pagination change
  useEffect(() => {
    fetchJobs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.search, filters.status, filters.tags, pagination.page]);


  const handleCreateJob = () => {
    setEditingJob(null);
    setShowModal(true);
  };

  const handleEditJob = (job: any) => {
    setEditingJob(job);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingJob(null);
  };

  return (
    <div className="jobs-board">
      <div className="jobs-board-header">
        <h2>Jobs</h2>
        <button onClick={handleCreateJob} className="btn btn-primary">
          + Create Job
        </button>
      </div>

      <FilterPanel onFiltersChange={setFilters} />

      {loading && <div className="loading">Loading...</div>}

      <div className="jobs-grid">
        {jobs.map(job => (
          <JobCard 
            key={job.id} 
            job={job}
            onEdit={() => handleEditJob(job)}
            onClick={() => navigate(`/jobs/${job.id}`)}
          />
        ))}
      </div>

      {pagination.total > pagination.perPage && (
        <div className="pagination">
          <button
            onClick={() => {
              setPage(pagination.page - 1);
            }}
            disabled={pagination.page === 1}
            className="btn"
          >
            Previous
          </button>
          <span>
            Page {pagination.page} of {Math.ceil(pagination.total / pagination.perPage)}
          </span>
          <button
            onClick={() => {
              setPage(pagination.page + 1);
            }}
            disabled={pagination.page >= Math.ceil(pagination.total / pagination.perPage)}
            className="btn"
          >
            Next
          </button>
        </div>
      )}

      {showModal && (
        <JobModal
          editingJob={editingJob}
          onClose={handleCloseModal}
          onSuccess={() => {
            handleCloseModal();
            fetchJobs();
          }}
        />
      )}
    </div>
  );
}
