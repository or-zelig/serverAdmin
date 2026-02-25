import { ReactNode, useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { Server, Activity, FileType, UserPlus, Menu, Moon, Sun } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
  title: string;
  actions?: ReactNode;
}

export function Layout({ children, title, actions }: LayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || savedTheme === 'light') {
      return savedTheme;
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <div className="app-layout">
      <aside className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <Server size={24} />
            <span>Admin Dashboard</span>
          </div>
        </div>
        <nav className="sidebar-nav">
          <ul>
            <li>
              <NavLink
                to="/sites"
                className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                onClick={closeSidebar}
              >
                <Server size={20} />
                <span>Sites</span>
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/monitoring"
                className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                onClick={closeSidebar}
              >
                <Activity size={20} />
                <span>Monitoring</span>
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/config-types"
                className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                onClick={closeSidebar}
              >
                <FileType size={20} />
                <span>Config Types</span>
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/registration"
                className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                onClick={closeSidebar}
              >
                <UserPlus size={20} />
                <span>Registration</span>
              </NavLink>
            </li>
          </ul>
        </nav>
      </aside>

      <div
        className={`sidebar-overlay ${isSidebarOpen ? 'show' : ''}`}
        onClick={closeSidebar}
      />

      <div className="main-content">
        <header className="header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button
              className="mobile-menu-toggle"
              onClick={toggleSidebar}
              aria-label="Toggle menu"
            >
              <Menu size={24} />
            </button>
            <h1 className="header-title">{title}</h1>
          </div>
          <div className="header-actions">
            {actions}
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
          </div>
        </header>
        <main className="page-content">{children}</main>
      </div>
    </div>
  );
}
