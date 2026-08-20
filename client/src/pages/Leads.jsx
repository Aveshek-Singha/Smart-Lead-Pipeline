import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { deleteLeadById, fetchLeads } from '../store/leadsSlice.js';
import { fetchSalesUsers } from '../store/authSlice.js';

export default function Leads() {
  const dispatch = useDispatch();
  const { items, status } = useSelector((state) => state.leads);
  const { user, salesUsers } = useSelector((state) => state.auth);
  const [filters, setFilters] = useState({ search: '', source: '', stage: '', score: '', assignedTo: '' });

  useEffect(() => {
    dispatch(fetchLeads(filters));
  }, [dispatch, filters]);

  useEffect(() => {
    if (user?.role === 'admin') dispatch(fetchSalesUsers());
  }, [dispatch, user?.role]);

  async function handleDelete(id) {
    if (!confirm('Delete this lead?')) return;
    try {
      await dispatch(deleteLeadById(id)).unwrap();
      toast.success('Lead deleted.');
    } catch (error) {
      toast.error(error.message);
    }
  }

  function setFilter(field, value) {
    setFilters((current) => ({ ...current, [field]: value }));
  }

  return (
    <section>
      <div className="page-header">
        <div>
          <h2>Leads</h2>
          <p className="muted">{status === 'loading' ? 'Loading leads...' : `${items.length} visible leads`}</p>
        </div>
        <Link className="primary-link" to="/leads/new">Add Lead</Link>
      </div>

      <div className="filters">
        <input placeholder="Search name, email, phone" value={filters.search} onChange={(e) => setFilter('search', e.target.value)} />
        <select value={filters.source} onChange={(e) => setFilter('source', e.target.value)}><option value="">All sources</option><option>Website</option><option>Facebook</option><option>Phone</option><option>Other</option></select>
        <select value={filters.stage} onChange={(e) => setFilter('stage', e.target.value)}><option value="">All stages</option><option>New</option><option>Qualified</option><option>Proposal</option><option>Won</option><option>Lost</option></select>
        <select value={filters.score} onChange={(e) => setFilter('score', e.target.value)}><option value="">All scores</option><option>Hot</option><option>Warm</option><option>Cold</option></select>
        {user?.role === 'admin' && (
          <select value={filters.assignedTo} onChange={(e) => setFilter('assignedTo', e.target.value)}>
            <option value="">All assignees</option>
            {salesUsers.map((salesUser) => <option key={salesUser._id} value={salesUser._id}>{salesUser.name}</option>)}
          </select>
        )}
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Name</th><th>Email</th><th>Phone</th><th>Source</th><th>Value</th><th>Stage</th><th>Score</th><th>Assigned To</th><th>Updated</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((lead) => (
              <tr key={lead._id}>
                <td>{lead.name}</td>
                <td>{lead.email}</td>
                <td>{lead.phone}</td>
                <td>{lead.source}</td>
                <td>${Number(lead.estimatedDealValue).toLocaleString()}</td>
                <td>{lead.stage}</td>
                <td><span className={`score score-${lead.leadScore?.toLowerCase()}`}>{lead.leadScore}</span></td>
                <td>{lead.assignedTo?.name || 'Unassigned'}</td>
                <td>{new Date(lead.updatedAt).toLocaleDateString()}</td>
                <td className="actions">
                  <Link to={`/leads/${lead._id}`}>Edit</Link>
                  {user?.role === 'admin' && <button className="text-danger" onClick={() => handleDelete(lead._id)}>Delete</button>}
                </td>
              </tr>
            ))}
            {!items.length && (
              <tr><td colSpan="10" className="empty-cell">No leads found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
