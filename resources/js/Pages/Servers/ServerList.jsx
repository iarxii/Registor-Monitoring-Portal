import React from 'react';
import MainLayout from '../../Layouts/MainLayout';
import { usePage, Inertia } from '@inertiajs/react';

export default function ServerList() {
  const { props } = usePage();
  const servers = props.servers || [];
  const user = props.auth?.user || null;
  const isAdmin = user?.role === 'admin' || user?.permissions?.includes('admin');

  function handleDelete(id) {
    if (!user || !isAdmin) return;
    if (!confirm('Are you sure you want to delete this server?')) return;
    Inertia.delete(`/servers/${id}`);
  }

  return (
    <MainLayout header="Servers">
      <div className="bg-white shadow rounded p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Servers</h2>
          {user?.role === 'admin' && (
            <a href="/servers/create" className="px-3 py-1 bg-indigo-600 text-white rounded">Add Server</a>
          )}
        </div>

        <div className="overflow-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Name</th>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">IP Address</th>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Environment</th>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Status</th>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {servers.length === 0 && (
                <tr><td colSpan="5" className="px-4 py-6 text-center text-gray-500">No servers yet</td></tr>
              )}
              {servers.map((s) => (
                <tr key={s.id}>
                  <td className="px-4 py-3">{s.name}</td>
                  <td className="px-4 py-3">{s.ip_address}</td>
                  <td className="px-4 py-3">{s.environment}</td>
                  <td className="px-4 py-3">{s.active ? <span className="text-green-600">Active</span> : <span className="text-red-600">Inactive</span>}</td>
                  <td className="px-4 py-3">
                    <a href={`/servers/${s.id}`} className="text-indigo-600 hover:underline mr-3">View</a>
                    {isAdmin && (
                      <>
                        <a href={`/servers/${s.id}/edit`} className="text-yellow-600 hover:underline mr-3">Edit</a>
                        <button onClick={() => handleDelete(s.id)} className="text-red-600">Delete</button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </MainLayout>
  );
}
