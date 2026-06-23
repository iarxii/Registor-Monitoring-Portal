import React, { useState, useEffect } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import axios from 'axios';

export default function Index({ auth }) {
    const [servers, setServers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchServers();
    }, []);

    const fetchServers = async () => {
        try {
            const response = await axios.get('/api/servers');
            setServers(response.data);
            setLoading(false);
        } catch (error) {
            console.error("Error fetching servers", error);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Are you sure you want to deactivate/delete this server?')) return;
        try {
            await axios.delete(`/api/servers/${id}`);
            fetchServers();
        } catch (error) {
            console.error("Error deleting server", error);
        }
    };

    return (
        <AuthenticatedLayout header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Server Management</h2>}>
            <Head title="Servers" />
            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-medium text-gray-900">All Servers</h3>
                            <Link href={route('servers.create')} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                                + Create Server
                            </Link>
                        </div>
                        
                        {loading ? (
                            <div className="text-center py-4">Loading servers...</div>
                        ) : (
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">IP Address</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Environment</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {servers.map(server => (
                                        <tr key={server.id}>
                                            <td className="px-6 py-4 whitespace-nowrap">{server.name}</td>
                                            <td className="px-6 py-4 whitespace-nowrap">{server.ip_address}</td>
                                            <td className="px-6 py-4 whitespace-nowrap capitalize">{server.environment}</td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${server.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                    {server.is_active ? 'Active' : 'Inactive'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                                                <Link href={route('servers.show', { id: server.id })} className="text-blue-600 hover:text-blue-900">View</Link>
                                                <Link href={route('servers.edit', { id: server.id })} className="text-yellow-600 hover:text-yellow-900">Edit</Link>
                                                <button onClick={() => handleDelete(server.id)} className="text-red-600 hover:text-red-900">Delete</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
