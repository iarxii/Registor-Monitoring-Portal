import React, { useEffect } from 'react';
import MainLayout from '../../Layouts/MainLayout';
import { useForm, usePage } from '@inertiajs/react';

export default function EditServer() {
  const { props } = usePage();
  const server = props.server || {};
  const user = props.auth?.user || null;
  const isAdmin = user?.role === 'admin' || user?.permissions?.includes('admin');

  const form = useForm({
    name: server.name || '',
    ip_address: server.ip_address || '',
    environment: server.environment || 'production',
    location: server.location || '',
    cpu: server.cpu || '',
    memory: server.memory || '',
    storage: server.storage || '',
    active: server.active ?? true,
  });

  useEffect(() => {
    if (!user || !isAdmin) {
      // basic protection: in a real app redirect server-side or with router
      alert('Unauthorized');
    }
  }, []);

  function submit(e) {
    e.preventDefault();
    form.put(`/servers/${server.id}`);
  }

  return (
    <MainLayout header={`Edit ${server.name || ''}`}>
      <div className="bg-white shadow rounded p-6 max-w-3xl">
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Name</label>
            <input value={form.data.name} onChange={(e) => form.setData('name', e.target.value)} className="mt-1 block w-full border rounded p-2" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">IP Address</label>
            <input value={form.data.ip_address} onChange={(e) => form.setData('ip_address', e.target.value)} className="mt-1 block w-full border rounded p-2" />
          </div>
          <div className="pt-4">
            <button type="submit" disabled={form.processing} className="px-4 py-2 bg-yellow-600 text-white rounded">Save</button>
          </div>
        </form>
      </div>
    </MainLayout>
  );
}
