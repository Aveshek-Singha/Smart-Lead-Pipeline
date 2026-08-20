import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDashboard } from '../store/leadsSlice.js';

const metrics = [
  ['Total Leads', 'totalLeads'],
  ['New Leads', 'newLeads'],
  ['Qualified Leads', 'qualifiedLeads'],
  ['Proposal Leads', 'proposalLeads'],
  ['Won Leads', 'wonLeads'],
  ['Lost Leads', 'lostLeads']
];

export default function Dashboard() {
  const dispatch = useDispatch();
  const dashboard = useSelector((state) => state.leads.dashboard);

  useEffect(() => {
    dispatch(fetchDashboard());
  }, [dispatch]);

  if (!dashboard) return <p>Loading dashboard...</p>;

  const maxStage = Math.max(...Object.values(dashboard.byStage), 1);

  return (
    <section>
      <div className="page-header">
        <div>
          <h2>Dashboard</h2>
          <p className="muted">Pipeline health and won value update from live lead data.</p>
        </div>
      </div>

      <div className="metric-grid">
        {metrics.map(([label, key]) => (
          <div className="metric-card" key={key}>
            <span>{label}</span>
            <strong>{dashboard[key]}</strong>
          </div>
        ))}
        <div className="metric-card accent">
          <span>Total Won Deal Value</span>
          <strong>${Number(dashboard.totalWonDealValue).toLocaleString()}</strong>
        </div>
        <div className="metric-card accent">
          <span>Conversion Rate</span>
          <strong>{dashboard.conversionRate.toFixed(1)}%</strong>
        </div>
      </div>

      <div className="visual-panel">
        <h3>Stage Summary</h3>
        {Object.entries(dashboard.byStage).map(([stage, count]) => (
          <div className="bar-row" key={stage}>
            <span>{stage}</span>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: `${(count / maxStage) * 100}%` }} />
            </div>
            <strong>{count}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}
