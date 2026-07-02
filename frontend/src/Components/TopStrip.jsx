import React, { useEffect, useRef, useState } from 'react';
import { Link, usePage } from '@inertiajs/react';

const appLogo = '/images/vector_logo.png';
const gdohLogo = '/images/gdoh_coa_3d.png';

const LoginIcon = ({ className = 'w-4 h-4' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15M12 9l-3 3m0 0 3 3m-3-3h12.75" />
  </svg>
);

const ArrowIcon = ({ className = 'w-4 h-4 text-slate-200' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
    <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.27a.75.75 0 01.02-1.06z" clipRule="evenodd" />
  </svg>
);

export default function TopStrip() {
  const { auth } = usePage().props;
  const user = auth?.user || null;
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handler = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const initials = user
    ? user.name
        .split(' ')
        .map((part) => part.charAt(0).toUpperCase())
        .slice(0, 2)
        .join('')
    : '';

  return (
    <div className="sticky top-0 z-50 w-full bg-slate-800 border-b border-slate-700 text-slate-100 shadow-2xl shadow-slate-900/20">
      <div className="mx-auto flex items-center justify-between px-4 py-3 gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/" className="flex items-center justify-center gap-2 h-14 min-w-0 rounded-full bg-white/90 px-3 py-2 border border-slate-200 shadow-sm">
            <img src={appLogo} alt="GDoH logo" className="h-10 w-auto object-contain" />
            <span className="text-slate-400">|</span>
            <img src={gdohLogo} alt="GDoH crest" className="h-10 w-auto object-contain" />
          </Link>
          <div>
            <div className="font-semibold text-white">GDoH ICT Server Management Tracking Portal</div>
            <div className="text-xs uppercase tracking-[0.24em] text-slate-400">Secure • Internal Tool</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {user ? (
            <div className="relative" ref={menuRef}>
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                className="inline-flex items-center gap-3 rounded-full border border-slate-600 bg-slate-900/95 px-4 py-2 text-sm text-white shadow-sm transition hover:bg-slate-800"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-sky-500 text-sm font-semibold text-white">
                  {initials || 'U'}
                </span>
                <span className="hidden sm:inline">{user.name}</span>
                <ArrowIcon />
              </button>
              {open && (
                <div className="absolute right-0 top-full mt-2 w-48 overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl shadow-slate-900/20">
                  <Link href={route('profile.edit')} className="block px-4 py-2 text-sm hover:bg-slate-100">
                    Profile
                  </Link>
                  <Link href={`${route('profile.edit')}?tab=settings`} className="block px-4 py-2 text-sm hover:bg-slate-100">
                    Settings
                  </Link>
                </div>
              )}
            </div>
          ) : (
            <Link
              href="/login"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-base font-semibold text-white transition hover:bg-blue-700"
            >
              Sign In
              <LoginIcon className="w-4 h-4" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
