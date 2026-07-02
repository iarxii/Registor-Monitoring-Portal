import React from 'react';
import MainLayout from '../../Layouts/MainLayout';
import { useForm, usePage } from '@inertiajs/react';

export default function CreateServer() {
  const { props } = usePage();
  const user = props.auth?.user || null;
  const isAdmin = user?.role === 'admin' || user?.permissions?.includes('admin');

  const form = useForm({
    name: '',
    ip_address: '',
    environment: 'production',
    location: '',
    cpu: '',
    memory: '',
    storage: '',
    active: true,
  });

  function submit(e) {
    e.preventDefault();
    if (!user || !isAdmin) return alert('Unauthorized');
    form.post('/servers');
  }

  return (
    <MainLayout header="Add Server">
      <div className="bg-white shadow rounded p-6 max-w-3xl">
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Name</label>
            <input value={form.data.name} onChange={(e) => form.setData('name', e.target.value)} className="mt-1 block w-full border rounded p-2" />
            {form.errors.name && <div className="text-red-600 text-sm">{form.errors.name}</div>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">IP Address</label>
            <input value={form.data.ip_address} onChange={(e) => form.setData('ip_address', e.target.value)} className="mt-1 block w-full border rounded p-2" />
            {form.errors.ip_address && <div className="text-red-600 text-sm">{form.errors.ip_address}</div>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Environment</label>
              <select value={form.data.environment} onChange={(e) => form.setData('environment', e.target.value)} className="mt-1 block w-full border rounded p-2">
                <option value="production">Production</option>
                <option value="staging">Staging</option>
                <option value="development">Development</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Location</label>
              <input value={form.data.location} onChange={(e) => form.setData('location', e.target.value)} className="mt-1 block w-full border rounded p-2" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">CPU</label>
              <input value={form.data.cpu} onChange={(e) => form.setData('cpu', e.target.value)} className="mt-1 block w-full border rounded p-2" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Memory</label>
              <input value={form.data.memory} onChange={(e) => form.setData('memory', e.target.value)} className="mt-1 block w-full border rounded p-2" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Storage</label>
              <input value={form.data.storage} onChange={(e) => form.setData('storage', e.target.value)} className="mt-1 block w-full border rounded p-2" />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={form.data.active} onChange={(e) => form.setData('active', e.target.checked)} />
              <span className="text-sm">Active</span>
            </label>
          </div>

          <div className="pt-4">
            <button type="submit" disabled={form.processing} className="px-4 py-2 bg-indigo-600 text-white rounded">Create Server</button>
          </div>
        </form>
      </div>
    </MainLayout>
  );
}
