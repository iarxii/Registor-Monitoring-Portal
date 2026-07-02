import React from 'react';
import { Link } from '@inertiajs/react';

function Item({ to, label, icon, active }) {
  return (
    <Link href={to} className={`flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100 ${active ? 'bg-gray-100 font-semibold' : 'text-gray-700'}`}>
      <span className="w-5 h-5" aria-hidden>
        {icon}
      </span>
      <span>{label}</span>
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
            <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center text-white font-bold">R</div>
            {!collapsed && <div className="font-semibold">Registor</div>}
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setCollapsed((s) => !s)} className="p-1 rounded hover:bg-gray-100">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
              </svg>
            </button>
          </div>
        </div>

        <nav className="px-2 py-3 space-y-1 overflow-auto">
          <div className="px-2 text-xs text-gray-500 uppercase tracking-wide">General</div>
          <Item to="/dashboard" label="Dashboard" icon={<svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M3 12h18M3 6h18M3 18h18"/></svg>} active={isActive('/dashboard')} />

          <div className="px-2 pt-4 text-xs text-gray-500 uppercase tracking-wide">Monitoring</div>
          <Item to="/servers" label="Servers" icon={<svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="4" width="18" height="6" rx="2"/><rect x="3" y="14" width="18" height="6" rx="2"/></svg>} active={isActive('/servers')} />
          <Item to="/uptime-logs" label="Uptime Logs" icon={<svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 12h18" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>} active={isActive('/uptime-logs')} />
          <Item to="/backup-logs" label="Backup Logs" icon={<svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 5v14M19 12H5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>} active={isActive('/backup-logs')} />

          {isAdmin && (
            <>
              <div className="px-2 pt-4 text-xs text-gray-500 uppercase tracking-wide">Admin</div>
              <Item to="/servers/create" label="Add Server" icon={<svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 5v14M5 12h14" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>} active={isActive('/servers/create')} />
              <Item to="/servers" label="Manage Servers" icon={<svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 6h16M4 12h8m-8 6h16" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>} active={isActive('/servers')} />
              <Item to="/admin/users" label="User Management" icon={<svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 12a4 4 0 100-8 4 4 0 000 8zm-7 9a7 7 0 0114 0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>} active={isActive('/admin/users')} />
              <Item to="/audit-logs" label="Audit Logs" icon={<svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M7 4h10l3 3v13H4V4h3z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>} active={isActive('/audit-logs')} />
            </>
          )}
        </nav>

        <div className="mt-auto p-4 text-xs text-gray-500">Version 1.0</div>
      </div>
    </aside>
  );
}

