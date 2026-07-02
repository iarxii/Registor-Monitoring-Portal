import React from 'react';

export default function TopStrip({ children }) {
  return (
    <div className="w-full bg-indigo-700 text-white text-sm">
      <div className="max-w-7xl mx-auto px-4 py-1 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 bg-white/20 rounded flex items-center justify-center text-xs font-semibold">R</div>
          <div className="font-medium">Registor Monitoring Portal</div>
        </div>
        <div className="opacity-90">Secure • Internal Tool</div>
      </div>
    </div>
  );
}
