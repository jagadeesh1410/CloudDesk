import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, Pencil, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../services/api';
import { Spinner } from '../components/common/Spinner';
import { Badge } from './DashboardPage';

export default function IncidentDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [incident, setIncident] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteOpen, setDeleteOpen] = useState(false);

  useEffect(() => { api.get(`/incidents/${id}`).then(({ data }) => setIncident(data.data.incident)).catch((e) => setError(e.message)).finally(() => setLoading(false)); }, [id]);
  const updateStatus = async (status) => {
    try { const { data } = await api.put(`/incidents/${id}`, { ...incident, status }); setIncident(data.data.incident); toast.success('Status updated'); }
    catch (e) { toast.error(e.message); }
  };
  const remove = async () => { try { await api.delete(`/incidents/${id}`); toast.success('Incident deleted'); navigate('/incidents'); } catch (e) { toast.error(e.message); } };

  if (loading) return <div className="page-state"><Spinner size={28} /><p>Loading incident...</p></div>;
  if (error) return <div className="error-state"><AlertTriangle />{error}</div>;
  return <div><button className="back-link" onClick={() => navigate('/incidents')}><ArrowLeft size={17} /> Back to incidents</button><article className="card details-card"><div className="details-heading"><div><span className="incident-id">{incident.incidentId}</span><h2>{incident.title}</h2></div><div className="details-actions"><Link className="button ghost" to={`/incidents/${id}/edit`}><Pencil size={17} /> Edit</Link><button className="button danger" onClick={() => setDeleteOpen(true)}><Trash2 size={17} /> Delete</button></div></div>
    <div className="details-grid"><section><h3>Description</h3><p className="description">{incident.description}</p></section><aside><div className="detail-row"><span>Status</span><Badge type="status" value={incident.status} /></div><div className="detail-row"><span>Priority</span><Badge type="priority" value={incident.priority} /></div><div className="detail-row"><span>Category</span><strong>{incident.category}</strong></div><div className="detail-row"><span>Reported by</span><strong>{incident.createdBy?.name}</strong></div><div className="detail-row"><span>Created</span><strong>{new Date(incident.createdAt).toLocaleString()}</strong></div><div className="detail-row"><span>Last updated</span><strong>{new Date(incident.updatedAt).toLocaleString()}</strong></div></aside></div>
    <div className="status-control"><div><h3>Update status</h3><p>Change the current incident stage.</p></div><div>{['Open','In Progress','Resolved'].map((status) => <button key={status} className={incident.status === status ? 'status-option selected' : 'status-option'} onClick={() => updateStatus(status)}>{status}</button>)}</div></div>
  </article>{deleteOpen && <div className="modal-backdrop"><div className="modal"><h3>Delete incident?</h3><p>This action cannot be undone.</p><div><button className="button ghost" onClick={() => setDeleteOpen(false)}>Cancel</button><button className="button danger" onClick={remove}>Delete</button></div></div></div>}</div>;
}
