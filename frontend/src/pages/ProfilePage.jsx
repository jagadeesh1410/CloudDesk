import { useEffect, useState } from 'react';
import { LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../hooks/useAuth';
import api from '../services/api';
import { Spinner } from '../components/common/Spinner';

export default function ProfilePage() {
  const { user, updateProfile, logout } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [summary, setSummary] = useState(null);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();
  useEffect(() => { api.get('/dashboard/stats').then(({ data }) => setSummary(data.data)).catch(() => {}); }, []);
  const save = async (event) => { event.preventDefault(); if (name.trim().length < 2) return toast.error('Name must be at least 2 characters'); setSaving(true); try { await updateProfile({ name }); toast.success('Profile updated'); } catch (e) { toast.error(e.message); } finally { setSaving(false); } };
  const signOut = async () => { await logout(); navigate('/login'); };
  return <div><div className="page-heading"><div><h2>My profile</h2><p>Manage your account and view your incident summary.</p></div></div><div className="profile-grid"><article className="card profile-card"><div className="profile-avatar">{user?.name?.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpper()}</div><form onSubmit={save}><label>Full name<input value={name} onChange={(e) => setName(e.target.value)} /></label><label>Email address<input value={user?.email || ''} readOnly /></label><div className="account-date">Account created {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : '—'}</div><div className="form-actions"><button className="button ghost" type="button" onClick={signOut}><LogOut size={17} /> Logout</button><button className="button primary" disabled={saving}>{saving ? <><Spinner size={16} /> Saving</> : 'Save changes'}</button></div></form></article><article className="card profile-summary"><h3>Incident summary</h3>{!summary ? <Spinner /> : <div className="summary-list"><div><span>Total</span><strong>{summary.total}</strong></div><div><span>Open</span><strong>{summary.open}</strong></div><div><span>In progress</span><strong>{summary.inProgress}</strong></div><div><span>Resolved</span><strong>{summary.resolved}</strong></div></div>}</article></div></div>;
}
