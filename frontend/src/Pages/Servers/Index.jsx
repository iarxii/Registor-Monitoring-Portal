import React, { useState, useEffect } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage } from '@inertiajs/react';
import axios from 'axios';

export default function Index() {
    const [servers, setServers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const user = usePage().props.auth?.user || {};
    const isAdmin = user.role === 'admin' || user.permissions?.includes('admin');

    useEffect(() => {
        fetchServers();
    }, []);

    const fetchServers = async () => {
        try {
            const response = await axios.get('/api/servers');
            setServers(response.data);
            setLoading(false);
        } catch (err) {
            setError('Unable to load servers.');
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to deactivate/delete this server?')) return;
        try {
            await axios.delete(`/api/servers/${id}`);
            fetchServers();
        } catch (err) {
            setError('Unable to delete server.');
        }
    };

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-bold text-slate-900">Server Management</h2>}>
            <Head title="Servers" />

            <div className="space-y-6">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h3 className="text-lg font-semibold text-slate-900">All Servers</h3>
                        <p className="mt-1 text-sm text-slate-500">Review uptime, environment, and actions for each server.</p>
                    </div>
                    {isAdmin && (
                        <Link
                            href={route('servers.create')}
                            className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
                        >
                            + Create Server
                        </Link>
                    )}
                </div>

                <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
                    <div className="px-4 py-5 sm:px-6">
                        <div className="flex flex-wrap items-center justify-between gap-4">
                            <div>
                                <p className="text-sm font-medium text-slate-500">Servers list</p>
                                <p className="mt-1 text-sm text-slate-400">Use the table below to manage servers and view status at a glance.</p>
                            </div>
                            <div className="rounded-full bg-slate-100 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-slate-600">
                                {isAdmin ? 'Admin view' : 'User view'}
                            </div>
                        </div>
                    </div>

                    {loading ? (
                        <div className="space-y-3 p-6">
                            {[...Array(4)].map((_, index) => (
                                <div key={index} className="h-12 rounded-2xl bg-slate-100" />
                            ))}
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-slate-200">
                                <thead className="bg-slate-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Name</th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">IP Address</th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Environment</th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Status</th>
                                        <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200 bg-white">
                                    {servers.length === 0 ? (
                                        <tr>
                                            <td colSpan="5" className="px-6 py-12 text-center text-sm text-slate-500">No servers available yet.</td>
                                        </tr>
                                    ) : (
                                        servers.map((server) => (
                                            <tr key={server.id} className="hover:bg-slate-50 transition-colors">
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-900">{server.name}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{server.ip_address}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm capitalize text-slate-600">{server.environment}</td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${server.is_active ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                                                        {server.is_active ? 'Active' : 'Inactive'}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                                                    <Link href={route('servers.show', { id: server.id })} className="text-blue-600 hover:text-blue-800">View</Link>
                                                    {isAdmin && (
                                                        <>
                                                            <Link href={route('servers.edit', { id: server.id })} className="text-amber-600 hover:text-amber-800">Edit</Link>
                                                            <button onClick={() => handleDelete(server.id)} className="text-rose-600 hover:text-rose-800">Delete</button>
                                                        </>
                                                    )}
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                {error && <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div>}
            </div>
        </AuthenticatedLayout>
    );
}
