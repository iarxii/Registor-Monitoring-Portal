import React from 'react';
import { Link } from '@inertiajs/react';

function Item({ to, label, icon, active, collapsed }) {
  return (
    <Link
      href={to}
      title={label}
      className={`min-w-0 flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100 ${active ? 'bg-gray-100 font-semibold' : 'text-gray-700'} ${collapsed ? 'justify-center' : ''}`}
    >
      <span className="w-5 h-5 flex items-center justify-center" aria-hidden>
        {icon}
      </span>
      {!collapsed && <span className="truncate">{label}</span>}
    </Link>
  );
}

export default function Sidebar({ user, collapsed, setCollapsed, mobileOpen, setMobileOpen }) {
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '';
  const isAdmin = user?.role === 'admin' || user?.permissions?.includes('admin');
  const isActive = (path) => pathname === path || pathname.startsWith(path + '/') || pathname.startsWith(path + '?');

  return (
    <aside className={`bg-white border-r transition-all duration-150 ${collapsed ? 'w-20' : 'w-64'} flex-shrink-0`}>
      <div className="h-full flex flex-col">
        <div className="px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center text-white font-bold">GPG</div>
            {!collapsed && <div className="font-semibold">Health-SMT.Portal</div>}
          </div>
          <button onClick={() => setCollapsed((s) => !s)} className="p-1 rounded hover:bg-gray-100">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
            </svg>
          </button>
        </div>

        <nav className="px-2 py-3 space-y-1 overflow-auto">
          <div className={`px-2 text-xs text-gray-500 uppercase tracking-wide ${collapsed ? 'text-center' : ''}`}>General</div>
          <Item
            to="/dashboard"
            label="Dashboard"
            icon={
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M4 19h16" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M7 16V10" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12 16V7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M17 16V13" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            }
            active={isActive('/dashboard')}
            collapsed={collapsed}
          />

          <div className={`px-2 pt-4 text-xs text-gray-500 uppercase tracking-wide ${collapsed ? 'text-center' : ''}`}>Monitoring</div>
          <Item
            to="/servers"
            label="Servers"
            icon={
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <rect x="3" y="4" width="18" height="6" rx="2" />
                <rect x="3" y="14" width="18" height="6" rx="2" />
              </svg>
            }
            active={isActive('/servers')}
            collapsed={collapsed}
          />
          <Item
            to="/uptime-logs"
            label="Server Uptime Logs"
            icon={
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="12" cy="12" r="8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12 8v4l2 2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M16.5 6.5L19 4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            }
            active={isActive('/uptime-logs')}
            collapsed={collapsed}
          />
          <Item
            to="/backup-logs"
            label="Database Backup Logs"
            icon={
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <rect x="3" y="7" width="18" height="10" rx="2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M7 10h10" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12 15v-3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M9 17h6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            }
            active={isActive('/backup-logs')}
            collapsed={collapsed}
          />

          {isAdmin && (
            <>
              <div className={`px-2 pt-4 text-xs text-gray-500 uppercase tracking-wide ${collapsed ? 'text-center' : ''}`}>Admin</div>
              <Item
                to="/servers/create"
                label="Add Server"
                icon={
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M12 5v14M5 12h14" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                }
                active={isActive('/servers/create')}
                collapsed={collapsed}
              />
              <Item
                to="/servers"
                label="Manage Servers"
                icon={
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M4 6h16M4 12h8m-8 6h16" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                }
                active={isActive('/servers')}
                collapsed={collapsed}
              />
            </>
          )}
        </nav>

        <div className="mt-auto p-4 text-xs text-gray-500">{collapsed ? 'v1.0' : 'Version 1.0'}</div>
      </div>
    </aside>
  );
}

