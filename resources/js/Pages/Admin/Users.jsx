import React from 'react';
import { router } from '@inertiajs/react';
import MainLayout from '../../Layouts/MainLayout';

export default function Users({ users }) {
  const handleRoleChange = (userId, role) => {
    router.post(`/admin/users/${userId}/role`, { role }, {
      preserveScroll: true,
      onSuccess: () => router.reload({ only: ['users'] }),
    });
  };

  return (
    <MainLayout header="User Management">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-3 text-left">Name</th>
                <th className="px-4 py-3 text-left">Email</th>
                <th className="px-4 py-3 text-left">Role</th>
                <th className="px-4 py-3 text-left">Last login</th>
                <th className="px-4 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {users.data.map((user) => (
                <tr key={user.id}>
                  <td className="px-4 py-3">{user.name}</td>
                  <td className="px-4 py-3">{user.email}</td>
                  <td className="px-4 py-3">{user.role}</td>
                  <td className="px-4 py-3 text-xs text-slate-500">{user.last_login_at ? new Date(user.last_login_at).toLocaleString() : 'Never'}</td>
                  <td className="px-4 py-3">
                    <select defaultValue={user.role} onChange={(event) => handleRoleChange(user.id, event.target.value)} className="rounded border border-slate-300 px-2 py-1">
                      <option value="user">User</option>
                      <option value="admin">Admin</option>
                    </select>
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
