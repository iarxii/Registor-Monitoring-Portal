import React, { useState } from 'react';
import Sidebar from '../Components/Sidebar';
import TopStrip from '../Components/TopStrip';
import Footer from '../Components/Footer';
import { usePage, Link, router } from '@inertiajs/react';

export default function MainLayout({ children, header }) {
  const { auth } = usePage().props || {};
  const user = auth?.user || null;
  const userRole = user?.role || (user?.permissions?.includes('admin') ? 'admin' : 'user');
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="relative min-h-screen  from-slate-50 via-white to-indigo-50 text-gray-900 overflow-hidden">
      {/* <div className="absolute inset-0 bg-[url('/images/f2393692-e537-433b-98d1-f74303152103.jpg')] bg-no-repeat bg-center bg-cover opacity-20 pointer-events-none" aria-hidden="true" /> */}
      <div className="absolute inset-0 bg-[url('/images/9ff6c6f9-5f3f-4f6f-a3bd-94ea4a586e30.jpg')] bg-no-repeat bg-center bg-cover opacity-20 pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(99,102,241,0.12),_transparent_20%),radial-gradient(circle_at_bottom_left,_rgba(59,130,246,0.08),_transparent_25%)]" aria-hidden="true" />
      <TopStrip />

      <div className="relative flex h-[calc(100vh-40px)]">
        <Sidebar
        user={user}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

        <div className="flex-1 flex flex-col overflow-auto">
          <header className="flex items-center justify-between px-4 py-3 bg-white border-b shadow-sm">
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
              <>
                <div className="text-sm text-gray-600">{user.name} • {user.role || (user.permissions?.includes('admin') ? 'admin' : 'user')}</div>
                <button
                  type="button"
                  onClick={() => router.post(route('logout'))}
                  className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
                >
                  Log Out
                </button>
              </>
            )}
          </div>
          </header>

          <main className="p-6 flex-1">
            <div className="max-w-7xl mx-auto">{children}</div>
          </main>

          <Footer />
        </div>
      </div>
    </div>
  );
}
