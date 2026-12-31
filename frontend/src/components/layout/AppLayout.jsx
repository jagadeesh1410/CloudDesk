import { useState } from 'react';
import {
  NavLink,
  Outlet,
  useLocation,
  useNavigate
} from 'react-router-dom';

import {
  LayoutDashboard,
  Ticket,
  PlusCircle,
  UserCircle,
  LogOut,
  Menu,
  X,
  Cloud
} from 'lucide-react';

import { useAuth } from '../../hooks/useAuth';

const links = [
  {
    to: '/dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard
  },
  {
    to: '/incidents',
    label: 'All Incidents',
    icon: Ticket
  },
  {
    to: '/incidents/new',
    label: 'Create Incident',
    icon: PlusCircle
  },
  {
    to: '/profile',
    label: 'My Profile',
    icon: UserCircle
  }
];

export function AppLayout() {
  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const title =
    links.find((item) => location.pathname === item.to)?.label ||
    (location.pathname.includes('/incidents/')
      ? 'Incident Details'
      : 'CloudDesk');

  const initials = user?.name
    ?.trim()
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase() || 'U';

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="app-shell">
      {open && (
        <button
          className="sidebar-backdrop"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
        />
      )}

      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="brand">
          <span className="brand-mark">
            <Cloud size={20} />
          </span>

          <span>CloudDesk</span>

          <button
            className="mobile-close"
            aria-label="Close sidebar"
            onClick={() => setOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `nav-item ${isActive ? 'active' : ''}`
              }
            >
              <Icon size={19} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <button
          className="nav-item sidebar-logout"
          onClick={handleLogout}
        >
          <LogOut size={19} />
          <span>Logout</span>
        </button>
      </aside>

      <div className="app-main">
        <header className="header">
          <div className="header-left">
            <button
              className="mobile-menu"
              aria-label="Open menu"
              onClick={() => setOpen(true)}
            >
              <Menu size={22} />
            </button>

            <h1>{title}</h1>
          </div>

          <div className="profile-menu-wrap">
            <button
              className="profile-button"
              aria-expanded={profileOpen}
              onClick={() =>
                setProfileOpen((value) => !value)
              }
            >
              <span className="avatar">
                {initials}
              </span>

              <span className="header-name">
                {user?.name}
              </span>
            </button>

            {profileOpen && (
              <div className="profile-dropdown">
                <button
                  onClick={() => {
                    setProfileOpen(false);
                    navigate('/profile');
                  }}
                >
                  My profile
                </button>

                <button onClick={handleLogout}>
                  Logout
                </button>
              </div>
            )}
          </div>
        </header>

        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}