import React, { useState, useEffect } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import axios from 'axios';

export default function Show({ id }) {
    const [server, setServer] = useState(null);

    useEffect(() => {
        axios.get(`/api/servers/${id}`)
            .then(res => setServer(res.data))
            .catch(err => console.error(err));
    }, [id]);

    return (
        <AuthenticatedLayout header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Server Details</h2>}>
            <Head title="Server Details" />
            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                        {!server ? <div>Loading...</div> : (
                            <div className="space-y-4 max-w-2xl">
                                <h3 className="text-2xl font-bold text-gray-900">{server.name}</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <div><span className="font-semibold">IP Address:</span> {server.ip_address}</div>
                                    <div><span className="font-semibold">Environment:</span> <span className="capitalize">{server.environment}</span></div>
                                    <div><span className="font-semibold">Location:</span> {server.location || 'N/A'}</div>
                                    <div><span className="font-semibold">Status:</span> {server.is_active ? 'Active' : 'Inactive'}</div>
                                    <div><span className="font-semibold">CPU:</span> {server.cpu_class || 'N/A'}</div>
                                    <div><span className="font-semibold">Memory:</span> {server.memory_category || 'N/A'}</div>
                                    <div><span className="font-semibold">Storage:</span> {server.storage_category || 'N/A'}</div>
                                </div>
                                <div className="pt-4 flex space-x-2">
                                    <Link href={route('servers.edit', { id: server.id })} className="bg-yellow-600 hover:bg-yellow-700 text-white font-bold py-2 px-4 rounded">Edit</Link>
                                    <Link href={route('servers.index')} className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded">Back to List</Link>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
