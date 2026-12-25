import { useState } from 'react';
import type { Theme } from '../../theme';
import './sidebar.css';

export type AppView = 'chat' | 'filespace';

type SidebarProps = {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  theme: Theme;
  onToggleTheme: () => void;
};

const COLLAPSED_STORAGE_KEY = 'argar-sidebar-collapsed';

function getInitialCollapsed(): boolean {
  try {
    return localStorage.getItem(COLLAPSED_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

function ChatIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4.5 6.75A2.25 2.25 0 016.75 4.5h10.5a2.25 2.25 0 012.25 2.25v7.5a2.25 2.25 0 01-2.25 2.25H11l-4.75 3.25V16.5h-.5a1.25 1.25 0 01-1.25-1.25V6.75z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FilesIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7 3.75h6.25L17.75 8.5v10.75A1.75 1.75 0 0116 21H7a1.75 1.75 0 01-1.75-1.75V5.5A1.75 1.75 0 017 3.75z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M13 3.75V8.5h4.75" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

function SidebarToggleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3.5" y="4.5" width="17" height="15" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M9.5 4.5v15" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="3.75" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20 14.5A8.25 8.25 0 019.5 4a8.25 8.25 0 1010.5 10.5z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const navItems = [
  { id: 'chat' as const, label: 'Chat', icon: <ChatIcon /> },
  { id: 'filespace' as const, label: 'Filespace', icon: <FilesIcon /> },
];

function Sidebar({ activeView, onNavigate, theme, onToggleTheme }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState<boolean>(getInitialCollapsed);

  const toggleCollapsed = () => {
    setIsCollapsed((previous) => {
      const next = !previous;
      try {
        localStorage.setItem(COLLAPSED_STORAGE_KEY, String(next));
      } catch {
        // Persistence is optional.
      }
      return next;
    });
  };

  return (
    <aside
      className={`sidebar${isCollapsed ? ' is-collapsed' : ''}`}
      aria-label="Sidebar navigation"
    >
      <div className="sidebar-header">
        <a className="brand" href="#top" aria-label="Argar home">
          <span className="brand-mark" aria-hidden="true">
            A
          </span>
          <span className="brand-name">Argar</span>
        </a>
        <button
          type="button"
          className="sidebar-toggle"
          onClick={toggleCollapsed}
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-expanded={!isCollapsed}
          title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <SidebarToggleIcon />
        </button>
      </div>

      <nav className="sidebar-nav" aria-label="Views">
        <p className="sidebar-section-label">Workspace</p>
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`sidebar-link${activeView === item.id ? ' is-active' : ''}`}
            aria-current={activeView === item.id ? 'page' : undefined}
            title={isCollapsed ? item.label : undefined}
            onClick={() => onNavigate(item.id)}
          >
            {item.icon}
            <span className="sidebar-link-label">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-user">
          <span className="user-avatar" aria-hidden="true">
            DU
          </span>
          <div className="user-info">
            <span className="user-name">Demo user</span>
            <span className="user-role">Local workspace</span>
          </div>
        </div>

        <button
          type="button"
          className="theme-toggle"
          role="switch"
          aria-checked={theme === 'dark'}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          onClick={onToggleTheme}
        >
          <span className="theme-toggle-label">
            {theme === 'dark' ? <MoonIcon /> : <SunIcon />}
            <span className="theme-toggle-text">
              {theme === 'dark' ? 'Dark theme' : 'Light theme'}
            </span>
          </span>
          <span className="theme-toggle-track" aria-hidden="true">
            <span className="theme-toggle-thumb" />
          </span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
