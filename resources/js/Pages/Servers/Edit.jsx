import React, { useState, useEffect } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import axios from 'axios';

export default function Edit({ id }) {
    const [formData, setFormData] = useState({
        name: '', ip_address: '', environment: 'production',
        location: '', cpu_class: '', memory_category: '',
        storage_category: '', is_active: true
    });
    const [loading, setLoading] = useState(true);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        axios.get(`/api/servers/${id}`)
            .then(res => {
                setFormData(res.data);
                setLoading(false);
            })
            .catch(err => console.error(err));
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.put(`/api/servers/${id}`, formData);
            router.visit(route('servers.index'));
        } catch (error) {
            if (error.response?.data?.errors) {
                setErrors(error.response.data.errors);
            }
        }
    };

    const handleChange = (e) => {
        const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        setFormData({ ...formData, [e.target.name]: value });
    };

    return (
        <AuthenticatedLayout header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Edit Server</h2>}>
            <Head title="Edit Server" />
            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                        {loading ? <div>Loading...</div> : (
                            <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Name</label>
                                    <input type="text" name="name" value={formData.name || ''} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" required />
                                    {errors.name && <span className="text-red-500 text-sm">{errors.name[0]}</span>}
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">IP Address</label>
                                    <input type="text" name="ip_address" value={formData.ip_address || ''} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" required />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Environment</label>
                                    <select name="environment" value={formData.environment || 'production'} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm">
                                        <option value="production">Production</option>
                                        <option value="sandbox">Sandbox</option>
                                        <option value="uat">UAT</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Location</label>
                                    <input type="text" name="location" value={formData.location || ''} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
                                </div>
                                <div className="grid grid-cols-3 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">CPU Class</label>
                                        <input type="text" name="cpu_class" value={formData.cpu_class || ''} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Memory</label>
                                        <input type="text" name="memory_category" value={formData.memory_category || ''} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Storage</label>
                                        <input type="text" name="storage_category" value={formData.storage_category || ''} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
                                    </div>
                                </div>
                                <div className="flex items-center">
                                    <input type="checkbox" name="is_active" checked={!!formData.is_active} onChange={handleChange} className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" />
                                    <label className="ml-2 block text-sm text-gray-900">Is Active</label>
                                </div>
                                <div className="pt-4 flex space-x-2">
                                    <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Update Server</button>
                                    <Link href={route('servers.index')} className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded">Cancel</Link>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
