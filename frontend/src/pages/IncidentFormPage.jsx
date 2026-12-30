import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../services/api';
import { Spinner } from '../components/common/Spinner';

export default function IncidentFormPage({ edit = false }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', description: '', category: 'Other', priority: 'Medium', status: 'Open' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(edit);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (edit) api.get(`/incidents/${id}`).then(({ data }) => {
      const incident = data.data.incident;
      setForm({ title: incident.title, description: incident.description, category: incident.category, priority: incident.priority, status: incident.status });
    }).catch((error) => toast.error(error.message)).finally(() => setLoading(false));
  }, [edit, id]);

  const submit = async (event) => {
    event.preventDefault();
    const next = {};
    if (form.title.trim().length < 3) next.title = 'Title must be at least 3 characters';
    if (form.description.trim().length < 10) next.description = 'Description must be at least 10 characters';
    setErrors(next);
    if (Object.keys(next).length) return;
    setSubmitting(true);
    try {
      if (edit) await api.put(`/incidents/${id}`, form);
      else await api.post('/incidents', form);
      toast.success(edit ? 'Incident updated' : 'Incident created');
      navigate(edit ? `/incidents/${id}` : '/incidents');
    } catch (error) { setErrors(error.fields || {}); toast.error(error.message); }
    finally { setSubmitting(false); }
  };
  if (loading) return <div className="page-state"><Spinner size={28} /><p>Loading incident...</p></div>;

  return <div className="form-page"><button className="back-link" onClick={() => navigate(-1)}><ArrowLeft size={17} /> Back</button><article className="card form-card"><div className="card-heading"><h2>{edit ? 'Edit incident' : 'Create incident'}</h2></div><form onSubmit={submit} noValidate>
    <label>Incident title<input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Brief summary of the issue" />{errors.title && <small className="field-error">{errors.title}</small>}</label>
    <label>Description<textarea rows="6" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Describe the issue, impact and relevant details" />{errors.description && <small className="field-error">{errors.description}</small>}</label>
    <div className="form-grid">
      <label>Category<select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>{['Network','Software','Hardware','Server','Security','Other'].map((v) => <option key={v}>{v}</option>)}</select></label>
      <label>Priority<select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>{['Low','Medium','High','Critical'].map((v) => <option key={v}>{v}</option>)}</select></label>
      <label>Status<select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>{['Open','In Progress','Resolved'].map((v) => <option key={v}>{v}</option>)}</select></label>
    </div>
    <div className="form-actions"><button type="button" className="button ghost" onClick={() => navigate('/incidents')}>Cancel</button><button className="button primary" disabled={submitting}>{submitting ? <><Spinner size={16} /> Saving</> : edit ? 'Save changes' : 'Create incident'}</button></div>
  </form></article></div>;
}
