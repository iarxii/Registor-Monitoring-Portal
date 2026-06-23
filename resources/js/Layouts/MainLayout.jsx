import React, { useState } from 'react';
import Sidebar from '../Components/Sidebar';
import { usePage } from '@inertiajs/react';

export default function MainLayout({ children, header }) {
  const { auth } = usePage().props || {};
  const user = auth?.user || null;
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-50 text-gray-900">
      <Sidebar
        user={user}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <div className="flex-1 flex flex-col overflow-auto">
        <header className="flex items-center justify-between px-4 py-3 bg-white border-b">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setCollapsed((s) => !s)}
              className="p-2 rounded-md hover:bg-gray-100 focus:outline-none"
              aria-label="Toggle sidebar"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            {header ? (
              typeof header === 'string' ? (
                <h1 className="text-lg font-medium">{header}</h1>
              ) : (
                // header is a React node (e.g., <h2>...), render it as provided
                <div className="text-lg font-medium">{header}</div>
              )
            ) : (
              <h1 className="text-lg font-medium">Dashboard</h1>
            )}
          </div>
          <div className="flex items-center space-x-3">
            {user && (
              <div className="text-sm text-gray-600">{user.name} • {user.role}</div>
            )}
          </div>
        </header>

        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
