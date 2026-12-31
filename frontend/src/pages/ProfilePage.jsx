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
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const navigate = useNavigate();

  const initials = user?.name
    ?.trim()
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase() || 'U';

  useEffect(() => {
    let active = true;

    const fetchSummary = async () => {
      try {
        setLoading(true);
        setError('');

        const { data } = await api.get('/dashboard/stats');

        if (active) {
          setSummary(data.data);
        }
      } catch (err) {
        if (active) {
          setError(err.message || 'Unable to load incident summary');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchSummary();

    return () => {
      active = false;
    };
  }, []);

  const save = async (event) => {
    event.preventDefault();

    const trimmedName = name.trim();

    if (trimmedName.length < 2) {
      return toast.error(
        'Name must be at least 2 characters'
      );
    }

    if (trimmedName.length > 80) {
      return toast.error(
        'Name must not exceed 80 characters'
      );
    }

    setSaving(true);

    try {
      await updateProfile({
        name: trimmedName
      });

      setName(trimmedName);
      toast.success('Profile updated successfully');

    } catch (err) {
      toast.error(
        err.message || 'Unable to update profile'
      );

    } finally {
      setSaving(false);
    }
  };

  const signOut = async () => {
    try {
      await logout();

      toast.success('Logged out successfully');

      navigate('/login', {
        replace: true
      });

    } catch (err) {
      toast.error(
        err.message || 'Unable to log out'
      );
    }
  };

  return (
    <div>
      <div className="page-heading">
        <div>
          <h2>My profile</h2>

          <p>
            Manage your account and view your incident summary.
          </p>
        </div>
      </div>

      <div className="profile-grid">

        <article className="card profile-card">

          <div className="profile-avatar">
            {initials}
          </div>

          <form onSubmit={save}>

            <label>
              Full name

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                minLength={2}
                maxLength={80}
                required
              />
            </label>

            <label>
              Email address

              <input
                type="email"
                value={user?.email || ''}
                readOnly
              />
            </label>

            <div className="account-date">
              Account created{' '}
              {user?.createdAt
                ? new Date(user.createdAt).toLocaleDateString()
                : '—'}
            </div>

            <div className="form-actions">

              <button
                className="button ghost"
                type="button"
                onClick={signOut}
              >
                <LogOut size={17} />
                Logout
              </button>

              <button
                className="button primary"
                type="submit"
                disabled={saving}
              >
                {saving ? (
                  <>
                    <Spinner size={16} />
                    Saving...
                  </>
                ) : (
                  'Save changes'
                )}
              </button>

            </div>
          </form>
        </article>

        <article className="card profile-summary">

          <h3>Incident summary</h3>

          {loading ? (
            <Spinner />
          ) : error ? (
            <p className="field-error">
              {error}
            </p>
          ) : (
            <div className="summary-list">

              <div>
                <span>Total</span>
                <strong>{summary?.total ?? 0}</strong>
              </div>

              <div>
                <span>Open</span>
                <strong>{summary?.open ?? 0}</strong>
              </div>

              <div>
                <span>In progress</span>
                <strong>{summary?.inProgress ?? 0}</strong>
              </div>

              <div>
                <span>Resolved</span>
                <strong>{summary?.resolved ?? 0}</strong>
              </div>

            </div>
          )}

        </article>

      </div>
    </div>
  );
}