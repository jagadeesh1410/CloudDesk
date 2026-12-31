import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import {
  AlertTriangle,
  CheckCircle2,
  CircleDot,
  Clock3,
  Plus,
  Ticket
} from 'lucide-react';

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip
} from 'recharts';

import api from '../services/api';
import { useAuth } from '../hooks/useAuth';
import { Spinner } from '../components/common/Spinner';

// Fixed colours for incident statuses
const STATUS_COLORS = {
  Open: '#F59E0B',
  'In Progress': '#8B5CF6',
  Resolved: '#16A34A'
};

// Fixed colours for incident priorities
const PRIORITY_COLORS = {
  Low: '#16A34A',
  Medium: '#2563EB',
  High: '#F59E0B',
  Critical: '#DC2626'
};

const DEFAULT_COLOR = '#64748B';

export default function DashboardPage() {
  const { user } = useAuth();

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch dashboard statistics
  useEffect(() => {
    let active = true;

    const fetchStats = async () => {
      setLoading(true);
      setError('');

      try {
        const { data } = await api.get('/dashboard/stats');

        if (active) {
          setStats(data.data);
        }

      } catch (err) {
        if (active) {
          setError(
            err.message || 'Unable to load dashboard statistics'
          );
        }

      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchStats();

    return () => {
      active = false;
    };
  }, []);

  // Loading state
  if (loading) {
    return (
      <div className="page-state">
        <Spinner size={28} />
        <p>Loading dashboard...</p>
      </div>
    );
  }

  // Error state
  if (error || !stats) {
    return (
      <div className="error-state">
        <AlertTriangle />
        {error || 'Dashboard statistics are unavailable'}
      </div>
    );
  }

  // Dashboard statistics cards
  const cards = [
    {
      label: 'Total incidents',
      value: stats.total,
      icon: Ticket,
      tone: 'blue'
    },
    {
      label: 'Open',
      value: stats.open,
      icon: CircleDot,
      tone: 'amber'
    },
    {
      label: 'In progress',
      value: stats.inProgress,
      icon: Clock3,
      tone: 'purple'
    },
    {
      label: 'Resolved',
      value: stats.resolved,
      icon: CheckCircle2,
      tone: 'green'
    },
    {
      label: 'Critical',
      value: stats.critical,
      icon: AlertTriangle,
      tone: 'red'
    }
  ];

  const firstName =
    user?.name?.trim().split(/\s+/)[0] || 'User';

  return (
    <div>

      {/* Page heading */}
      <div className="page-heading">
        <div>
          <h2>Welcome back, {firstName}</h2>

          <p>
            Here is your incident management overview.
          </p>
        </div>

        <Link
          className="button primary"
          to="/incidents/new"
        >
          <Plus size={18} />
          Create incident
        </Link>
      </div>

      {/* Statistics cards */}
      <div className="stat-grid">
        {cards.map(({ label, value, icon: Icon, tone }) => (
          <article
            className="stat-card"
            key={label}
          >
            <div className={`stat-icon ${tone}`}>
              <Icon size={20} />
            </div>

            <div>
              <p>{label}</p>
              <strong>{value ?? 0}</strong>
            </div>
          </article>
        ))}
      </div>

      {/* Dashboard charts */}
      <div className="dashboard-grid">

        <DistributionChart
          title="Status distribution"
          data={stats.statusDistribution || []}
          colors={STATUS_COLORS}
          emptyMessage="No incident status data yet"
        />

        <DistributionChart
          title="Priority distribution"
          data={stats.priorityDistribution || []}
          colors={PRIORITY_COLORS}
          emptyMessage="No incident priority data yet"
        />

      </div>

      {/* Recent incidents */}
      <article className="card recent-card">

        <div className="card-heading">
          <h3>Recent incidents</h3>

          <Link to="/incidents">
            View all
          </Link>
        </div>

        {stats.recent?.length ? (
          <div className="table-wrap">

            <table>
              <thead>
                <tr>
                  <th>Incident ID</th>
                  <th>Title</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Created</th>
                </tr>
              </thead>

              <tbody>
                {stats.recent.map((incident) => (
                  <tr key={incident._id}>

                    <td>
                      <Link
                        className="incident-link"
                        to={`/incidents/${incident._id}`}
                      >
                        {incident.incidentId}
                      </Link>
                    </td>

                    <td>{incident.title}</td>

                    <td>
                      <Badge
                        type="priority"
                        value={incident.priority}
                      />
                    </td>

                    <td>
                      <Badge
                        type="status"
                        value={incident.status}
                      />
                    </td>

                    <td>
                      {new Date(
                        incident.createdAt
                      ).toLocaleDateString()}
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>

          </div>
        ) : (
          <EmptyMini
            text="No incidents have been created yet"
          />
        )}

      </article>

    </div>
  );
}

// Reusable distribution chart component
function DistributionChart({
  title,
  data,
  colors,
  emptyMessage
}) {
  return (
    <article className="card chart-card">

      <div className="card-heading">
        <h3>{title}</h3>
      </div>

      {data.length ? (
        <div className="chart-wrap">

          <ResponsiveContainer
            width="100%"
            height={220}
          >
            <PieChart>

              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                innerRadius={58}
                outerRadius={82}
                paddingAngle={3}
              >
                {data.map((entry) => (
                  <Cell
                    key={entry.name}
                    fill={
                      colors[entry.name] || DEFAULT_COLOR
                    }
                  />
                ))}
              </Pie>

              <Tooltip />

            </PieChart>
          </ResponsiveContainer>

          {/* Chart legend */}
          <div className="chart-legend">

            {data.map((entry) => (
              <span key={entry.name}>

                <i
                  style={{
                    background:
                      colors[entry.name] || DEFAULT_COLOR
                  }}
                />

                {entry.name}: {entry.value}

              </span>
            ))}

          </div>

        </div>

      ) : (
        <EmptyMini text={emptyMessage} />
      )}

    </article>
  );
}

// Reusable priority and status badge
export function Badge({ type, value }) {
  const label = value || 'Unknown';

  return (
    <span
      className={`badge ${type}-${label
        .toLowerCase()
        .replace(/\s+/g, '-')}`}
    >
      {label}
    </span>
  );
}

// Reusable empty state
function EmptyMini({ text }) {
  return (
    <div className="empty-mini">
      <Ticket size={24} />
      <p>{text}</p>
    </div>
  );
}