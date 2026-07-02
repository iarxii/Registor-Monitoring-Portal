import React, { useEffect, useState } from 'react';
import axios from 'axios';
import MainLayout from '../../Layouts/MainLayout';
import KpiCard from '../../Components/KpiCard';

export default function UptimeLogs() {
  const [status, setStatus] = useState([]);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [manualLoading, setManualLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    setSuccess(null);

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

  useEffect(() => {
    loadData();
  }, []);

  const upCount = status.filter(item => item.status === 'up').length;
  const downCount = status.filter(item => item.status === 'down').length;
  const summaryCards = [
    {
      title: 'Monitored servers',
      value: status.length,
      subtitle: `${status.length} active`,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      ),
      borderClass: 'border-blue-500',
      iconBg: 'bg-blue-50',
      iconColor: 'text-blue-600',
      indicatorDir: 'up',
      indicatorValue: `${status.length ? Math.round((upCount / status.length) * 100) : 0}%`,
      indicatorLabel: 'Servers currently up',
    },
    {
      title: 'Currently up',
      value: upCount,
      subtitle: 'Healthy servers',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      ),
      borderClass: 'border-emerald-500',
      iconBg: 'bg-emerald-50',
      iconColor: 'text-emerald-600',
      indicatorDir: 'up',
      indicatorValue: `${downCount} down`,
      indicatorLabel: 'From latest status',
    },
    {
      title: 'Recent checks',
      value: logs.length,
      subtitle: 'Events recorded',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      borderClass: 'border-slate-500',
      iconBg: 'bg-slate-50',
      iconColor: 'text-slate-600',
      detail: 'Latest uptime checks across servers',
    },
  ];

  const runManualCheck = async () => {
    setManualLoading(true);
    setSuccess(null);
    setError(null);

    try {
      const response = await axios.post('/api/monitoring/check');
      setSuccess(response.data?.message || 'Server check started successfully.');
      await loadData();
    } catch (err) {
      const message = err?.response?.data?.message || err?.message || 'Unable to start manual server check.';
      setError(message);
    } finally {
      setManualLoading(false);
    }
  };

  return (
    <MainLayout header="Uptime Logs">
      <div className="space-y-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Live monitoring overview</h2>
            <p className="text-sm text-slate-500">Run an on-demand server health check and review the latest uptime stats.</p>
          </div>
          <button
            type="button"
            disabled={manualLoading}
            onClick={runManualCheck}
            className="inline-flex items-center justify-center rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-400"
          >
            {manualLoading ? 'Running check…' : 'Run server check'}
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {summaryCards.map((card, index) => (
            <KpiCard
              key={index}
              title={card.title}
              value={card.value}
              subtitle={card.subtitle}
              icon={card.icon}
              iconBg={card.iconBg}
              iconColor={card.iconColor}
              accentClass={card.borderClass}
              indicatorDir={card.indicatorDir}
              indicatorValue={card.indicatorValue}
              indicatorLabel={card.indicatorLabel}
              detail={card.detail}
            />
          ))}
        </div>

        {success && <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">{success}</div>}
        {error && <div className="rounded-2xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">{error}</div>}

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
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
