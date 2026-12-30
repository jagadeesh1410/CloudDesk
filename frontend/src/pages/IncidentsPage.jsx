import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AlertTriangle, Eye, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../services/api';
import { Badge } from './DashboardPage';
import { Spinner } from '../components/common/Spinner';

export default function IncidentsPage() {
  const [params, setParams] = useSearchParams();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState(params.get('search') || '');
  const [deleteId, setDeleteId] = useState(null);

  const load = () => {
    api.get('/incidents', { params: Object.fromEntries(params.entries()) })
      .then(({ data }) => setResult(data.data)).catch((e) => setError(e.message)).finally(() => setLoading(false));
  };
  useEffect(load, [params]);

  const updateFilter = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    next.set('page', '1');
    setLoading(true);
    setParams(next);
  };
  const submitSearch = (event) => { event.preventDefault(); updateFilter('search', search); };
  const confirmDelete = async () => {
    try { await api.delete(`/incidents/${deleteId}`); toast.success('Incident deleted'); setDeleteId(null); setLoading(true); load(); }
    catch (e) { toast.error(e.message); }
  };

  return <div>
    <div className="page-heading"><div><h2>All incidents</h2><p>Search, filter and manage your incident records.</p></div><Link className="button primary" to="/incidents/new"><Plus size={18} /> Create incident</Link></div>
    <article className="card">
      <div className="filters">
        <form className="search-box" onSubmit={submitSearch}><Search size={17} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search title or ID" /><button type="submit">Search</button></form>
        <select value={params.get('category') || ''} onChange={(e) => updateFilter('category', e.target.value)}><option value="">All categories</option>{['Network','Software','Hardware','Server','Security','Other'].map((v) => <option key={v}>{v}</option>)}</select>
        <select value={params.get('priority') || ''} onChange={(e) => updateFilter('priority', e.target.value)}><option value="">All priorities</option>{['Low','Medium','High','Critical'].map((v) => <option key={v}>{v}</option>)}</select>
        <select value={params.get('status') || ''} onChange={(e) => updateFilter('status', e.target.value)}><option value="">All statuses</option>{['Open','In Progress','Resolved'].map((v) => <option key={v}>{v}</option>)}</select>
        <select value={params.get('sort') || '-createdAt'} onChange={(e) => updateFilter('sort', e.target.value)}><option value="-createdAt">Newest first</option><option value="createdAt">Oldest first</option><option value="-updatedAt">Recently updated</option></select>
        <button className="button ghost" onClick={() => setParams({})}>Clear</button>
      </div>
      {loading ? <div className="page-state"><Spinner /><p>Loading incidents...</p></div> : error ? <div className="error-state"><AlertTriangle />{error}</div> : !result?.incidents.length ? <div className="empty-state"><div><Search size={24} /></div><h3>No incidents found</h3><p>Create an incident or adjust your filters.</p><Link className="button primary" to="/incidents/new">Create incident</Link></div> : <>
        <div className="table-wrap"><table><thead><tr><th>Incident ID</th><th>Title</th><th>Category</th><th>Priority</th><th>Status</th><th>Created</th><th>Updated</th><th>Actions</th></tr></thead><tbody>{result.incidents.map((incident) => <tr key={incident._id}><td><Link className="incident-link" to={`/incidents/${incident._id}`}>{incident.incidentId}</Link></td><td>{incident.title}</td><td>{incident.category}</td><td><Badge type="priority" value={incident.priority} /></td><td><Badge type="status" value={incident.status} /></td><td>{new Date(incident.createdAt).toLocaleDateString()}</td><td>{new Date(incident.updatedAt).toLocaleDateString()}</td><td><div className="row-actions"><Link title="View" to={`/incidents/${incident._id}`}><Eye size={17} /></Link><Link title="Edit" to={`/incidents/${incident._id}/edit`}><Pencil size={17} /></Link><button title="Delete" onClick={() => setDeleteId(incident._id)}><Trash2 size={17} /></button></div></td></tr>)}</tbody></table></div>
        <Pagination pagination={result.pagination} onPage={(page) => updateFilter('page', String(page))} />
      </>}
    </article>
    {deleteId && <div className="modal-backdrop"><div className="modal"><h3>Delete incident?</h3><p>This action cannot be undone.</p><div><button className="button ghost" onClick={() => setDeleteId(null)}>Cancel</button><button className="button danger" onClick={confirmDelete}>Delete</button></div></div></div>}
  </div>;
}

function Pagination({ pagination, onPage }) {
  return <div className="pagination"><span>{pagination.totalRecords} records</span><div><button disabled={pagination.currentPage <= 1} onClick={() => onPage(pagination.currentPage - 1)}>Previous</button><span>Page {pagination.currentPage} of {Math.max(1, pagination.totalPages)}</span><button disabled={pagination.currentPage >= pagination.totalPages} onClick={() => onPage(pagination.currentPage + 1)}>Next</button></div></div>;
}
