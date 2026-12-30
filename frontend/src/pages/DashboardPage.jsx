import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, CheckCircle2, CircleDot, Clock3, Plus, Ticket } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import api from '../services/api';
import { useAuth } from '../hooks/useAuth';
import { Spinner } from '../components/common/Spinner';

const COLORS = ['#2563EB', '#F59E0B', '#16A34A', '#64748B'];

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/dashboard/stats').then(({ data }) => setStats(data.data)).catch((e) => setError(e.message)).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="page-state"><Spinner size={28} /><p>Loading dashboard...</p></div>;
  if (error) return <div className="error-state"><AlertTriangle />{error}</div>;

  const cards = [
    { label: 'Total incidents', value: stats.total, icon: Ticket, tone: 'blue' },
    { label: 'Open', value: stats.open, icon: CircleDot, tone: 'amber' },
    { label: 'In progress', value: stats.inProgress, icon: Clock3, tone: 'purple' },
    { label: 'Resolved', value: stats.resolved, icon: CheckCircle2, tone: 'green' },
    { label: 'Critical', value: stats.critical, icon: AlertTriangle, tone: 'red' }
  ];
  return (
    <div>
      <div className="page-heading"><div><h2>Welcome back, {user?.name?.split(' ')[0]}</h2><p>Here is your incident management overview.</p></div><Link className="button primary" to="/incidents/new"><Plus size={18} /> Create incident</Link></div>
      <div className="stat-grid">{cards.map(({ label, value, icon: Icon, tone }) => <article className="stat-card" key={label}><div className={`stat-icon ${tone}`}><Icon size={20} /></div><div><p>{label}</p><strong>{value}</strong></div></article>)}</div>
      <div className="dashboard-grid">
        <article className="card chart-card"><div className="card-heading"><h3>Status distribution</h3></div>{stats.statusDistribution.length ? <div className="chart-wrap"><ResponsiveContainer width="100%" height={220}><PieChart><Pie data={stats.statusDistribution} dataKey="value" nameKey="name" innerRadius={58} outerRadius={82} paddingAngle={3}>{stats.statusDistribution.map((entry, i) => <Cell key={entry.name} fill={COLORS[i % COLORS.length]} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer><div className="chart-legend">{stats.statusDistribution.map((entry, i) => <span key={entry.name}><i style={{ background: COLORS[i % COLORS.length] }} />{entry.name}: {entry.value}</span>)}</div></div> : <EmptyMini text="No incident status data yet" />}</article>
        <article className="card chart-card"><div className="card-heading"><h3>Priority distribution</h3></div>{stats.priorityDistribution.length ? <div className="chart-wrap"><ResponsiveContainer width="100%" height={220}><PieChart><Pie data={stats.priorityDistribution} dataKey="value" nameKey="name" innerRadius={58} outerRadius={82} paddingAngle={3}>{stats.priorityDistribution.map((entry, i) => <Cell key={entry.name} fill={['#16A34A','#2563EB','#F59E0B','#DC2626'][i % 4]} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer><div className="chart-legend">{stats.priorityDistribution.map((entry, i) => <span key={entry.name}><i style={{ background: ['#16A34A','#2563EB','#F59E0B','#DC2626'][i % 4] }} />{entry.name}: {entry.value}</span>)}</div></div> : <EmptyMini text="No incident priority data yet" />}</article>
      </div>
      <article className="card recent-card"><div className="card-heading"><h3>Recent incidents</h3><Link to="/incidents">View all</Link></div>{stats.recent.length ? <div className="table-wrap"><table><thead><tr><th>Incident ID</th><th>Title</th><th>Priority</th><th>Status</th><th>Created</th></tr></thead><tbody>{stats.recent.map((incident) => <tr key={incident._id}><td><Link className="incident-link" to={`/incidents/${incident._id}`}>{incident.incidentId}</Link></td><td>{incident.title}</td><td><Badge type="priority" value={incident.priority} /></td><td><Badge type="status" value={incident.status} /></td><td>{new Date(incident.createdAt).toLocaleDateString()}</td></tr>)}</tbody></table></div> : <EmptyMini text="No incidents have been created yet" />}</article>
    </div>
  );
}

export function Badge({ type, value }) {
  return <span className={`badge ${type}-${value.toLowerCase().replace(' ', '-')}`}>{value}</span>;
}
function EmptyMini({ text }) { return <div className="empty-mini"><Ticket size={24} /><p>{text}</p></div>; }
