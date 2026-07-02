import React from 'react';
import MainLayout from '../../Layouts/MainLayout';

export default function AuditLogs({ logs }) {
  return (
    <MainLayout header="Audit Logs">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-3 text-left">User</th>
                <th className="px-4 py-3 text-left">Action</th>
                <th className="px-4 py-3 text-left">Details</th>
                <th className="px-4 py-3 text-left">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {logs.data.map((log) => (
                <tr key={log.id}>
                  <td className="px-4 py-3">{log.user?.name || 'System'}</td>
                  <td className="px-4 py-3">{log.action}</td>
                  <td className="px-4 py-3 text-xs text-slate-600">{log.description}{log.metadata?.ip ? ` · ${log.metadata.ip}` : ''}</td>
                  <td className="px-4 py-3">{new Date(log.created_at).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </MainLayout>
  );
}
