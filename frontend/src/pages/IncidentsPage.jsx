import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  Eye,
  Pencil,
  Plus,
  Search,
  Trash2
} from 'lucide-react';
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
  const [deleting, setDeleting] = useState(false);
  const [refresh, setRefresh] = useState(0);

  // Fetch incidents whenever filters or pagination change
  useEffect(() => {
    let active = true;

    const load = async () => {
      setLoading(true);
      setError('');

      try {
        const { data } = await api.get('/incidents', {
          params: Object.fromEntries(params.entries())
        });

        if (active) {
          setResult(data.data);
        }

      } catch (err) {
        if (active) {
          setError(err.message || 'Unable to load incidents');
        }

      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    load();

    return () => {
      active = false;
    };
  }, [params, refresh]);

  // Update filters and pagination
  const updateFilter = (key, value) => {
    const next = new URLSearchParams(params);

    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }

    // Reset to page 1 only when changing filters
    if (key !== 'page') {
      next.set('page', '1');
    }

    setParams(next);
  };

  // Search incidents
  const submitSearch = (event) => {
    event.preventDefault();
    updateFilter('search', search.trim());
  };

  // Clear all filters and search input
  const clearFilters = () => {
    setSearch('');
    setParams({});
  };

  // Delete incident
  const confirmDelete = async () => {
    if (!deleteId || deleting) return;

    setDeleting(true);

    try {
      await api.delete(`/incidents/${deleteId}`);

      toast.success('Incident deleted');
      setDeleteId(null);

      const currentPage = result?.pagination?.currentPage || 1;

      // Return to the previous page if the last
      // incident on the current page is deleted
      if (
        result?.incidents?.length === 1 &&
        currentPage > 1
      ) {
        updateFilter('page', String(currentPage - 1));
      } else {
        setRefresh((previous) => previous + 1);
      }

    } catch (err) {
      toast.error(err.message || 'Unable to delete incident');

    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <div className="page-heading">
        <div>
          <h2>All incidents</h2>
          <p>Search, filter and manage your incident records.</p>
        </div>

        <Link
          className="button primary"
          to="/incidents/new"
        >
          <Plus size={18} />
          Create incident
        </Link>
      </div>

      <article className="card">

        {/* Search and filters */}
        <div className="filters">

          <form
            className="search-box"
            onSubmit={submitSearch}
          >
            <Search size={17} />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search title or ID"
              aria-label="Search incidents"
            />

            <button type="submit">Search</button>
          </form>

          {/* Category filter */}
          <select
            aria-label="Filter by category"
            value={params.get('category') || ''}
            onChange={(e) =>
              updateFilter('category', e.target.value)
            }
          >
            <option value="">All categories</option>

            {[
              'Network',
              'Software',
              'Hardware',
              'Server',
              'Security',
              'Other'
            ].map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>

          {/* Priority filter */}
          <select
            aria-label="Filter by priority"
            value={params.get('priority') || ''}
            onChange={(e) =>
              updateFilter('priority', e.target.value)
            }
          >
            <option value="">All priorities</option>

            {['Low', 'Medium', 'High', 'Critical'].map(
              (value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              )
            )}
          </select>

          {/* Status filter */}
          <select
            aria-label="Filter by status"
            value={params.get('status') || ''}
            onChange={(e) =>
              updateFilter('status', e.target.value)
            }
          >
            <option value="">All statuses</option>

            {['Open', 'In Progress', 'Resolved'].map(
              (value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              )
            )}
          </select>

          {/* Sorting */}
          <select
            aria-label="Sort incidents"
            value={params.get('sort') || '-createdAt'}
            onChange={(e) =>
              updateFilter('sort', e.target.value)
            }
          >
            <option value="-createdAt">Newest first</option>
            <option value="createdAt">Oldest first</option>
            <option value="-updatedAt">Recently updated</option>
          </select>

          <button
            type="button"
            className="button ghost"
            onClick={clearFilters}
          >
            Clear
          </button>

        </div>

        {/* Loading state */}
        {loading ? (
          <div className="page-state">
            <Spinner />
            <p>Loading incidents...</p>
          </div>

        ) : error ? (

          /* Error state */
          <div className="error-state">
            <AlertTriangle />
            {error}

            <button
              className="button ghost"
              onClick={() =>
                setRefresh((previous) => previous + 1)
              }
            >
              Retry
            </button>
          </div>

        ) : !result?.incidents?.length ? (

          /* Empty state */
          <div className="empty-state">
            <div>
              <Search size={24} />
            </div>

            <h3>No incidents found</h3>

            <p>Create an incident or adjust your filters.</p>

            <Link
              className="button primary"
              to="/incidents/new"
            >
              Create incident
            </Link>
          </div>

        ) : (
          <>
            {/* Incident records */}
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Incident ID</th>
                    <th>Title</th>
                    <th>Category</th>
                    <th>Priority</th>
                    <th>Status</th>
                    <th>Created</th>
                    <th>Updated</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {result.incidents.map((incident) => (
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

                      <td>{incident.category}</td>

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

                      <td>
                        {new Date(
                          incident.updatedAt
                        ).toLocaleDateString()}
                      </td>

                      <td>
                        <div className="row-actions">

                          <Link
                            title="View"
                            aria-label="View incident"
                            to={`/incidents/${incident._id}`}
                          >
                            <Eye size={17} />
                          </Link>

                          <Link
                            title="Edit"
                            aria-label="Edit incident"
                            to={`/incidents/${incident._id}/edit`}
                          >
                            <Pencil size={17} />
                          </Link>

                          <button
                            title="Delete"
                            aria-label="Delete incident"
                            onClick={() =>
                              setDeleteId(incident._id)
                            }
                          >
                            <Trash2 size={17} />
                          </button>

                        </div>
                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <Pagination
              pagination={result.pagination}
              onPage={(page) =>
                updateFilter('page', String(page))
              }
            />
          </>
        )}
      </article>

      {/* Delete confirmation modal */}
      {deleteId && (
        <div className="modal-backdrop">
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-modal-title"
          >
            <h3 id="delete-modal-title">
              Delete incident?
            </h3>

            <p>This action cannot be undone.</p>

            <div>
              <button
                className="button ghost"
                disabled={deleting}
                onClick={() => setDeleteId(null)}
              >
                Cancel
              </button>

              <button
                className="button danger"
                disabled={deleting}
                onClick={confirmDelete}
              >
                {deleting ? (
                  <>
                    <Spinner size={16} />
                    Deleting...
                  </>
                ) : (
                  'Delete'
                )}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

// Pagination component
function Pagination({ pagination, onPage }) {
  if (!pagination) return null;

  const {
    currentPage,
    totalPages,
    totalRecords
  } = pagination;

  return (
    <div className="pagination">

      <span>
        {totalRecords} {totalRecords === 1 ? 'record' : 'records'}
      </span>

      <div>
        <button
          disabled={currentPage <= 1}
          onClick={() => onPage(currentPage - 1)}
        >
          Previous
        </button>

        <span>
          Page {currentPage} of {Math.max(1, totalPages)}
        </span>

        <button
          disabled={currentPage >= totalPages}
          onClick={() => onPage(currentPage + 1)}
        >
          Next
        </button>
      </div>

    </div>
  );
}