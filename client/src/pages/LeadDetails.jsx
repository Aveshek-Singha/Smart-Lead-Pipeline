import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import LeadForm from '../components/LeadForm.jsx';
import { clearCurrent, fetchLead, saveLead } from '../store/leadsSlice.js';

export default function LeadDetails({ mode }) {
  const { id } = useParams();
  const isNew = mode === 'new';
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { current } = useSelector((state) => state.leads);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    dispatch(clearCurrent());
    if (!isNew && id) dispatch(fetchLead(id));
  }, [dispatch, id, isNew]);

  async function handleSubmit(lead) {
    setSaving(true);
    try {
      const result = await dispatch(saveLead({ id: isNew ? null : id, lead })).unwrap();
      toast.success(result.message || 'Lead saved.');
      navigate(`/leads/${result.lead._id}`);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <section>
      <div className="page-header">
        <div>
          <h2>{isNew ? 'Add Lead' : 'Lead Details'}</h2>
          <p className="muted">{isNew ? 'Create a lead or update an existing email match.' : current?.leadScore ? `${current.leadScore} lead` : 'Loading lead...'}</p>
        </div>
        <Link className="secondary-button" to="/leads">Back to leads</Link>
      </div>
      {!isNew && !current ? <p>Loading lead...</p> : <LeadForm initialLead={isNew ? null : current} onSubmit={handleSubmit} saving={saving} />}
    </section>
  );
}
