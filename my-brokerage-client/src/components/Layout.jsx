import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { LogOut, Menu } from 'lucide-react';
import './Layout.css';

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isAdmin = user?.role === 'Admin';

  return (
    <div className="layout">
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo">MB</div>
          <h2>My-Brokerage</h2>
        </div>

        <nav className="sidebar-nav">
          {isAdmin ? (
            <>
              <Link
                to="/admin/dashboard"
                className="nav-link"
                onClick={() => setSidebarOpen(false)}
              >
                Dashboard
              </Link>
              <Link
                to="/admin/vendors"
                className="nav-link"
                onClick={() => setSidebarOpen(false)}
              >
                Vendors
              </Link>
            </>
          ) : (
            <Link
              to="/vendor/dashboard"
              className="nav-link"
              onClick={() => setSidebarOpen(false)}
            >
              Dashboard
            </Link>
          )}
        </nav>

        <div className="sidebar-footer">
          <div className="user-info">
            <div className="user-avatar">
              {user?.name
                ?.split(' ')
                .map((n) => n[0])
                .join('')}
            </div>
            <div>
              <p className="user-role">{user?.role}</p>
              <p className="user-mobile">{user?.mobile}</p>
            </div>
          </div>
          <button className="logout-btn" onClick={handleLogout}>
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="main-content">
        {/* Top Bar */}
        <div className="top-bar">
          <button
            className="menu-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <Menu size={24} />
          </button>
          <div className="top-bar-spacer"></div>
          <button className="logout-btn-mobile" onClick={handleLogout}>
            <LogOut size={20} />
          </button>
        </div>

        {/* Content */}
        <main className="content">{children}</main>
      </div>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}
    </div>
  );
}
