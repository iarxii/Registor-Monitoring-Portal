import React, { useEffect, useState } from 'react';
import axios from 'axios';
import MainLayout from '../../Layouts/MainLayout';

export default function UptimeLogs() {
  const [status, setStatus] = useState([]);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [statusRes, logsRes] = await Promise.all([
          axios.get('/api/monitoring/status'),
          axios.get('/api/monitoring/logs'),
        ]);
        setStatus(statusRes.data || []);
        setLogs(logsRes.data || []);
        setError(null);
      } catch (err) {
        const message = err?.response?.data?.message || err?.message || 'Unable to load monitoring data.';
        setError(message);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  return (
    <MainLayout header="Uptime Logs">
      <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-sm text-slate-500">Monitored servers</p>
            <p className="mt-2 text-2xl font-semibold text-slate-900">{status.length}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-sm text-slate-500">Currently up</p>
            <p className="mt-2 text-2xl font-semibold text-emerald-600">{status.filter(item => item.status === 'up').length}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-sm text-slate-500">Recent checks</p>
            <p className="mt-2 text-2xl font-semibold text-slate-900">{logs.length}</p>
          </div>
        </div>

        {error && <div className="rounded-2xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">{error}</div>}

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 px-4 py-4 sm:px-6">
            <h3 className="text-lg font-semibold text-slate-900">Live server status</h3>
          </div>

          {loading ? (
            <div className="p-6 text-sm text-slate-500">Loading monitoring data...</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Server</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Last checked</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Probe</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {status.length === 0 ? (
                    <tr><td colSpan="5" className="px-6 py-8 text-center text-sm text-slate-500">No monitoring data yet.</td></tr>
                  ) : status.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50">
                      <td className="px-6 py-4 text-sm text-slate-900">{item.name}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${item.status === 'up' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">{item.last_checked_at ? new Date(item.last_checked_at).toLocaleString() : '—'}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{item.probe_type || '—'}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{item.notes || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
