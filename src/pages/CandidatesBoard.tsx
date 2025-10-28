import React, { useEffect, useMemo } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd';
import { useCandidatesStore } from '../store/candidatesStore';
import CandidateCard from '../components/CandidateCard';
import './CandidatesBoard.css';

const STAGES: Array<{ id: string; title: string }> = [
  { id: 'applied', title: 'Applied' },
  { id: 'screen', title: 'Screen' },
  { id: 'tech', title: 'Tech Interview' },
  { id: 'offer', title: 'Offer' },
  { id: 'hired', title: 'Hired' },
  { id: 'rejected', title: 'Rejected' },
];

export default function CandidatesBoard() {
  const { candidates, loading, fetchCandidates, updateCandidateStage, setSearchQuery } = useCandidatesStore();
  const [searchText, setSearchText] = React.useState('');

  useEffect(() => {
    fetchCandidates();
  }, [fetchCandidates]);

  const filteredCandidates = useMemo(() => {
    if (!searchText) return candidates;
    const query = searchText.toLowerCase();
    return candidates.filter(c => 
      c.name.toLowerCase().includes(query) || 
      c.email.toLowerCase().includes(query)
    );
  }, [candidates, searchText]);

  const candidatesByStage = useMemo(() => {
    const grouped: Record<string, typeof candidates> = {};
    STAGES.forEach(stage => {
      grouped[stage.id] = [];
    });
    filteredCandidates.forEach(candidate => {
      grouped[candidate.stage].push(candidate);
    });
    return grouped;
  }, [filteredCandidates]);

  const handleDragEnd = async (result: DropResult) => {
    if (!result.destination) return;

    const { draggableId, destination } = result;
    const candidateId = draggableId;
    const newStage = destination.droppableId as typeof candidates[0]['stage'];

    await updateCandidateStage(candidateId, newStage);
  };

  return (
    <div className="candidates-board">
      <div className="candidates-board-header">
        <h2>Candidates</h2>
        <input
          type="text"
          value={searchText}
          onChange={(e) => {
            setSearchText(e.target.value);
            setSearchQuery(e.target.value);
          }}
          placeholder="Search by name or email..."
          style={{
            padding: '0.75rem',
            border: '1px solid #e2e8f0',
            borderRadius: '0.5rem',
            fontSize: '1rem',
            minWidth: '300px',
          }}
        />
      </div>

      {loading && <div style={{ textAlign: 'center', padding: '2rem' }}>Loading...</div>}

      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="kanban-board">
          {STAGES.map(stage => (
            <div key={stage.id} className="kanban-column">
              <h3 className="kanban-column-title">
                {stage.title} ({candidatesByStage[stage.id]?.length || 0})
              </h3>
              <Droppable droppableId={stage.id}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    style={{
                      backgroundColor: snapshot.isDraggingOver ? '#f1f5f9' : 'transparent',
                      minHeight: '400px',
                      padding: '0.5rem',
                      borderRadius: '0.5rem',
                      transition: 'background-color 0.2s',
                    }}
                  >
                    {candidatesByStage[stage.id]?.map((candidate, index) => (
                      <Draggable
                        key={candidate.id}
                        draggableId={candidate.id}
                        index={index}
                      >
                        {(provided, snapshot) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            style={{
                              ...provided.draggableProps.style,
                              opacity: snapshot.isDragging ? 0.8 : 1,
                            }}
                          >
                            <CandidateCard candidate={candidate} />
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>
          ))}
        </div>
      </DragDropContext>
    </div>
  );
}
