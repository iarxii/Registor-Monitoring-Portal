import React from 'react';
import MainLayout from '../../Layouts/MainLayout';
import { usePage } from '@inertiajs/react';

export default function Dashboard() {
  const { props } = usePage();
  const stats = props.stats || { total: 0, active: 0, uptime: '0%', failed_backups: 0 };

  return (
    <MainLayout header="Dashboard">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-4 rounded shadow">
          <div className="text-sm text-gray-500">Total Servers</div>
          <div className="text-2xl font-semibold">{stats.total}</div>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <div className="text-sm text-gray-500">Active Servers</div>
          <div className="text-2xl font-semibold">{stats.active}</div>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <div className="text-sm text-gray-500">Uptime</div>
          <div className="text-2xl font-semibold">{stats.uptime}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded shadow min-h-[200px]">
          <div className="text-sm text-gray-600 mb-2">Uptime Trends</div>
          <div className="h-40 flex items-center justify-center text-gray-400">[Chart placeholder]</div>
        </div>
        <div className="bg-white p-4 rounded shadow min-h-[200px]">
          <div className="text-sm text-gray-600 mb-2">Backup Success vs Failure</div>
          <div className="h-40 flex items-center justify-center text-gray-400">[Chart placeholder]</div>
        </div>
      </div>
    </MainLayout>
  );
}
