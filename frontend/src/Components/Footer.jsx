import React from 'react';

export default function Footer() {
  return (
    <footer className="fixed bottom-0 left-0 right-0 z-40 bg-slate-800 text-slate-200 border-t border-slate-700 shadow-2xl shadow-slate-900/20">
      <div className="mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between text-sm">
        <div className="text-center md:text-left">© {new Date().getFullYear()} GDoH ICT Server Management Tracking Portal — Internal Monitoring</div>
        <div className="flex items-center gap-4 mt-2 md:mt-0">
          <a className="flex items-center gap-2 text-slate-300 hover:text-white" href="#">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M12 11c0-1.657-1.343-3-3-3S6 9.343 6 11v5h12v-5c0-1.657-1.343-3-3-3s-3 1.343-3 3"/></svg>
            Privacy
          </a>
          <a className="flex items-center gap-2 text-slate-300 hover:text-white" href="#">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            Status
          </a>
          <span className="text-slate-400">v1.0</span>
        </div>
      </div>
    </footer>
  );
}
