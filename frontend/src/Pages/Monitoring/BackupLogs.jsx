import React, { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import MainLayout from '../../Layouts/MainLayout';
import Modal from '../../Components/Modal';
import KpiCard from '../../Components/KpiCard';

function formatDateTimeLocal(value) {
  return value ? new Date(value).toISOString().slice(0, 16) : '';
}

function humanReadableDate(value) {
  return value ? new Date(value).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }) : 'Not set';
}

function generateBackupName(serverName = '', status = 'Success', datetime = '') {
  const safeServer = serverName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '') || 'backup';

  const datePart = datetime ? datetime.replace(/[:T]/g, '-').slice(0, 16) : 'now';
  return `${safeServer}-${status.toLowerCase()}-${datePart}`;
}

export default function BackupLogs() {
  const [showCaptureModal, setShowCaptureModal] = useState(false);
  const [backups] = useState([]);
  const [servers, setServers] = useState([]);
  const [form, setForm] = useState({
    backupName: '',
    serverId: '',
    status: 'Success',
    notes: '',
    startedAt: formatDateTimeLocal(new Date()),
    manualDate: false,
  });
  const [backupNameTouched, setBackupNameTouched] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState(null);
  const [saveSuccess, setSaveSuccess] = useState(null);

  useEffect(() => {
    const loadServers = async () => {
      try {
        const response = await axios.get('/api/servers');
        setServers(response.data || []);
      } catch (err) {
        setServers([]);
      }
    };

    loadServers();
  }, []);

  const selectedServer = useMemo(
    () => servers.find((item) => String(item.id) === String(form.serverId)) || null,
    [form.serverId, servers],
  );

  const canSave = Boolean(selectedServer && servers.length > 0);

  const summaryCards = [
    {
      title: 'Backups recorded',
      value: backups.length,
      subtitle: 'Total backup entries',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      ),
      borderClass: 'border-blue-500',
      iconBg: 'bg-blue-50',
      iconColor: 'text-blue-600',
      detail: 'Captured backups available for reporting',
    },
    {
      title: 'Last backup',
      value: '—',
      subtitle: 'Most recent capture',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      borderClass: 'border-emerald-500',
      iconBg: 'bg-emerald-50',
      iconColor: 'text-emerald-600',
      detail: 'No backup history yet',
    },
    {
      title: 'Pending backups',
      value: 0,
      subtitle: 'Awaiting processing',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      borderClass: 'border-amber-500',
      iconBg: 'bg-amber-50',
      iconColor: 'text-amber-600',
      indicatorDir: 'down',
      indicatorValue: '0 pending',
      indicatorLabel: 'No current backlog',
    },
  ];

  const handleSaveBackup = async () => {
    if (!canSave) {
      return;
    }

    setSaving(true);
    setSaveError(null);
    setSaveSuccess(null);

    const payload = {
      location: selectedServer?.location || 'BMDH',
      system_type: selectedServer?.environment === 'Surgical Case' ? 'Surgical Case' : 'FBU',
      monitoring_date: form.startedAt,
      monitored_by: selectedServer?.name || selectedServer?.hostname || `Server ${selectedServer?.id}`,
      status: form.status.toLowerCase() === 'failed' ? 'down' : 'up',
      notes: form.notes,
      backup_location: selectedServer?.name || selectedServer?.hostname || `Server ${selectedServer?.id}`,
      backup_file_name: form.backupName,
    };

    try {
      await axios.post('/monitoring', payload);
      setSaveSuccess('Backup details saved successfully.');
      setShowCaptureModal(false);
      setForm((current) => ({
        ...current,
        backupName: '',
        serverId: '',
        status: 'Success',
        notes: '',
        startedAt: formatDateTimeLocal(new Date()),
        manualDate: false,
      }));
      setBackupNameTouched(false);
    } catch (err) {
      const message = err?.response?.data?.message || err?.message || 'Unable to save backup details.';
      setSaveError(message);
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    if (backupNameTouched) {
      return;
    }

    const serverName = selectedServer?.name || selectedServer?.hostname || '';
    const autoName = generateBackupName(serverName, form.status, form.startedAt);
    setForm((current) => ({ ...current, backupName: autoName }));
  }, [selectedServer, form.status, form.startedAt, backupNameTouched]);

  const handleFormChange = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const toggleManualDate = () => {
    setForm((current) => ({
      ...current,
      manualDate: !current.manualDate,
      startedAt: current.manualDate ? current.startedAt : formatDateTimeLocal(new Date()),
    }));
  };

  return (
    <MainLayout header="Backup Logs">
      <div className="space-y-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Backup activity and capture</h2>
            <p className="text-sm text-slate-500">Review your backup history and record new backup events.</p>
          </div>
          <button
            type="button"
            onClick={() => setShowCaptureModal(true)}
            className="inline-flex items-center justify-center rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 transition"
          >
            Capture backup details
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

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
          <div className="border-b border-slate-200 px-4 py-4 sm:px-6 flex items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">Backup history</h3>
              <p className="text-sm text-slate-500">Track completed backup runs and review status details.</p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Backup name</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Server</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Started</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Duration</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {backups.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="px-6 py-8 text-center text-sm text-slate-500">No backup entries yet.</td>
                  </tr>
                ) : backups.map((entry) => (
                  <tr key={entry.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4 text-sm text-slate-900">{entry.name}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">{entry.server}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${entry.status === 'Success' ? 'bg-emerald-100 text-emerald-700' : entry.status === 'Failed' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'}`}>
                        {entry.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">{entry.startedAt}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">{entry.duration}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">{entry.notes || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <Modal show={showCaptureModal} onClose={() => setShowCaptureModal(false)} maxWidth="lg">
          <div className="px-6 py-5 sm:px-8">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-xl font-semibold text-slate-900">Capture Backup Details</h3>
                <p className="mt-1 text-sm text-slate-500">Submit the latest backup metadata for audit review.</p>
              </div>
              <button
                type="button"
                onClick={() => setShowCaptureModal(false)}
                className="rounded-full bg-slate-100 p-2 text-slate-500 hover:bg-slate-200"
              >
                <span className="sr-only">Close</span>
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700">Backup name</label>
                <input
                  type="text"
                  value={form.backupName}
                  onChange={(event) => {
                    setBackupNameTouched(true);
                    handleFormChange('backupName', event.target.value);
                  }}
                  placeholder="Automatically generated backup name"
                  className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">Server</label>
                <select
                  value={form.serverId}
                  onChange={(event) => {
                    handleFormChange('serverId', event.target.value);
                  }}
                  className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                >
                  <option value="">Select server</option>
                  {servers.map((server) => (
                    <option key={server.id} value={server.id}>
                      {server.name || server.hostname || `Server ${server.id}`}
                    </option>
                  ))}
                </select>
                <p className="mt-2 text-sm text-slate-500">
                  {!servers.length
                    ? 'No servers found. Add a server first to capture backup details.'
                    : !form.serverId
                    ? 'Select a server to enable saving the backup record.'
                    : 'Choose the server that generated this backup.'}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">Backup date and time</label>
                <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <input
                    type="datetime-local"
                    value={form.startedAt}
                    readOnly={!form.manualDate}
                    onChange={(event) => handleFormChange('startedAt', event.target.value)}
                    className={`min-w-0 flex-1 rounded-2xl border px-4 py-3 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 ${form.manualDate ? 'bg-white' : 'bg-slate-100'}`}
                  />
                  <button
                    type="button"
                    onClick={toggleManualDate}
                    className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    {form.manualDate ? 'Lock date' : 'Edit date'}
                  </button>
                </div>
                {!form.manualDate && (
                  <p className="mt-2 text-sm text-slate-500">Using current timestamp: {humanReadableDate(form.startedAt)}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">Backup status</label>
                <select
                  value={form.status}
                  onChange={(event) => handleFormChange('status', event.target.value)}
                  className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                >
                  <option>Success</option>
                  <option>Warning</option>
                  <option>Failed</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">Notes</label>
                <textarea
                  rows="4"
                  value={form.notes}
                  onChange={(event) => handleFormChange('notes', event.target.value)}
                  className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                  placeholder="Add any details about the backup run"
                />
              </div>
            </div>

            {saveError && (
              <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                {saveError}
              </div>
            )}
            {saveSuccess && (
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                {saveSuccess}
              </div>
            )}
            <div className="mt-6 flex items-center justify-end gap-3 border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={() => setShowCaptureModal(false)}
                className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveBackup}
                disabled={!canSave || saving}
                className="rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-400"
              >
                {saving ? 'Saving…' : servers.length ? 'Save backup details' : 'No servers available'}
              </button>
            </div>
          </div>
        </Modal>
      </div>
    </MainLayout>
  );
}
