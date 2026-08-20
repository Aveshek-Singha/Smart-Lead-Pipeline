import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchSalesUsers } from '../store/authSlice.js';

const emptyLead = {
  name: '',
  email: '',
  phone: '',
  source: 'Website',
  estimatedDealValue: 0,
  stage: 'New',
  assignedTo: ''
};

export default function LeadForm({ initialLead, onSubmit, saving }) {
  const dispatch = useDispatch();
  const { user, salesUsers } = useSelector((state) => state.auth);
  const [form, setForm] = useState(emptyLead);

  useEffect(() => {
    if (user?.role === 'admin') dispatch(fetchSalesUsers());
  }, [dispatch, user?.role]);

  useEffect(() => {
    if (initialLead) {
      setForm({
        name: initialLead.name || '',
        email: initialLead.email || '',
        phone: initialLead.phone || '',
        source: initialLead.source || 'Website',
        estimatedDealValue: initialLead.estimatedDealValue || 0,
        stage: initialLead.stage || 'New',
        assignedTo: initialLead.assignedTo?._id || initialLead.assignedTo || ''
      });
    } else {
      setForm(emptyLead);
    }
  }, [initialLead]);

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  return (
    <form className="form-grid" onSubmit={(event) => {
      event.preventDefault();
      onSubmit(form);
    }}>
      <label>Name<input required value={form.name} onChange={(e) => updateField('name', e.target.value)} /></label>
      <label>Email<input required type="email" value={form.email} onChange={(e) => updateField('email', e.target.value)} /></label>
      <label>Phone<input required value={form.phone} onChange={(e) => updateField('phone', e.target.value)} /></label>
      <label>Source
        <select value={form.source} onChange={(e) => updateField('source', e.target.value)}>
          <option>Website</option>
          <option>Facebook</option>
          <option>Phone</option>
          <option>Other</option>
        </select>
      </label>
      <label>Estimated Deal Value
        <input required min="0" type="number" value={form.estimatedDealValue} onChange={(e) => updateField('estimatedDealValue', e.target.value)} />
      </label>
      <label>Stage
        <select value={form.stage} onChange={(e) => updateField('stage', e.target.value)}>
          <option>New</option>
          <option>Qualified</option>
          <option>Proposal</option>
          <option>Won</option>
          <option>Lost</option>
        </select>
      </label>
      {user?.role === 'admin' && (
        <label>Assigned To
          <select value={form.assignedTo} onChange={(e) => updateField('assignedTo', e.target.value)}>
            <option value="">Choose sales user</option>
            {salesUsers.map((salesUser) => (
              <option key={salesUser._id} value={salesUser._id}>{salesUser.name}</option>
            ))}
          </select>
        </label>
      )}
      <div className="form-actions">
        <button disabled={saving}>{saving ? 'Saving...' : 'Save Lead'}</button>
      </div>
    </form>
  );
}
