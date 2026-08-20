import { useEffect } from 'react';
import { DndContext, useDraggable, useDroppable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { changeLeadStage, fetchLeads } from '../store/leadsSlice.js';

const stages = ['New', 'Qualified', 'Proposal', 'Won', 'Lost'];

function LeadCard({ lead, onStageChange }) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({ id: lead._id });
  const style = { transform: CSS.Translate.toString(transform) };

  return (
    <article ref={setNodeRef} style={style} className="lead-card" {...listeners} {...attributes}>
      <div>
        <strong>{lead.name}</strong>
        <span className={`score score-${lead.leadScore?.toLowerCase()}`}>{lead.leadScore}</span>
      </div>
      <p>{lead.email}</p>
      <p>${Number(lead.estimatedDealValue).toLocaleString()} · {lead.source}</p>
      <select value={lead.stage} onPointerDown={(e) => e.stopPropagation()} onChange={(e) => onStageChange(lead._id, e.target.value)}>
        {stages.map((stage) => <option key={stage}>{stage}</option>)}
      </select>
      <Link onPointerDown={(e) => e.stopPropagation()} to={`/leads/${lead._id}`}>Details</Link>
    </article>
  );
}

function PipelineColumn({ stage, leads, onStageChange }) {
  const { setNodeRef, isOver } = useDroppable({ id: stage });
  return (
    <section ref={setNodeRef} className={`pipeline-column ${isOver ? 'drop-active' : ''}`}>
      <h3>{stage} <span>{leads.length}</span></h3>
      <div className="pipeline-stack">
        {leads.map((lead) => <LeadCard key={lead._id} lead={lead} onStageChange={onStageChange} />)}
        {!leads.length && <p className="empty-column">No leads</p>}
      </div>
    </section>
  );
}

export default function Pipeline() {
  const dispatch = useDispatch();
  const leads = useSelector((state) => state.leads.items);

  useEffect(() => {
    dispatch(fetchLeads({}));
  }, [dispatch]);

  async function moveLead(id, stage) {
    try {
      await dispatch(changeLeadStage({ id, stage })).unwrap();
      toast.success('Lead stage updated.');
      dispatch(fetchLeads({}));
    } catch (error) {
      toast.error(error.message);
    }
  }

  function handleDragEnd(event) {
    const id = event.active?.id;
    const stage = event.over?.id;
    const lead = leads.find((item) => item._id === id);
    if (id && stage && lead?.stage !== stage) moveLead(id, stage);
  }

  return (
    <section>
      <div className="page-header">
        <div>
          <h2>Pipeline</h2>
          <p className="muted">Drag cards or use the stage dropdown to persist movement.</p>
        </div>
        <Link className="primary-link" to="/leads/new">Add Lead</Link>
      </div>
      <DndContext onDragEnd={handleDragEnd}>
        <div className="pipeline-board">
          {stages.map((stage) => (
            <PipelineColumn
              key={stage}
              stage={stage}
              leads={leads.filter((lead) => lead.stage === stage)}
              onStageChange={moveLead}
            />
          ))}
        </div>
      </DndContext>
    </section>
  );
}
