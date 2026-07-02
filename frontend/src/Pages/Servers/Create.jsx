import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import axios from 'axios';

export default function Create() {
    const [formData, setFormData] = useState({
        name: '',
        ip_address: '',
        environment: 'production',
        location: '',
        cpu_class: '',
        memory_category: '',
        storage_category: '',
        is_active: true,
    });
    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setErrors({});

        try {
            await axios.post('/api/servers', formData);
            router.visit(route('servers.index'));
        } catch (error) {
            if (error.response?.data?.errors) {
                setErrors(error.response.data.errors);
            }
        } finally {
            setSubmitting(false);
        }
    };

    const handleChange = (e) => {
        const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        setFormData({ ...formData, [e.target.name]: value });
    };

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-bold text-slate-900">Create Server</h2>}>
            <Head title="Create Server" />

            <div className="space-y-6">
                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl">
                    <div className="mb-6">
                        <p className="text-sm font-semibold text-slate-500">New server instance</p>
                        <p className="mt-1 text-sm text-slate-400">Add a server to your monitoring fleet with environment, location and capacity metadata.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid gap-6 lg:grid-cols-2">
                            <div>
                                <label className="block text-sm font-medium text-slate-700">Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="mt-2 block w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm focus:border-blue-500 focus:bg-white focus:outline-none"
                                    required
                                />
                                {errors.name && <p className="mt-2 text-sm text-rose-600">{errors.name[0]}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700">IP Address</label>
                                <input
                                    type="text"
                                    name="ip_address"
                                    value={formData.ip_address}
                                    onChange={handleChange}
                                    className="mt-2 block w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm focus:border-blue-500 focus:bg-white focus:outline-none"
                                    required
                                />
                                {errors.ip_address && <p className="mt-2 text-sm text-rose-600">{errors.ip_address[0]}</p>}
                            </div>
                        </div>

                        <div className="grid gap-6 lg:grid-cols-2">
                            <div>
                                <label className="block text-sm font-medium text-slate-700">Environment</label>
                                <select
                                    name="environment"
                                    value={formData.environment}
                                    onChange={handleChange}
                                    className="mt-2 block w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm focus:border-blue-500 focus:bg-white focus:outline-none"
                                >
                                    <option value="production">Production</option>
                                    <option value="sandbox">Sandbox</option>
                                    <option value="uat">UAT</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700">Location</label>
                                <input
                                    type="text"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    className="mt-2 block w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm focus:border-blue-500 focus:bg-white focus:outline-none"
                                />
                            </div>
                        </div>

                        <div className="grid gap-6 lg:grid-cols-3">
                            <div>
                                <label className="block text-sm font-medium text-slate-700">CPU / Class</label>
                                <input
                                    type="text"
                                    name="cpu_class"
                                    value={formData.cpu_class}
                                    onChange={handleChange}
                                    className="mt-2 block w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm focus:border-blue-500 focus:bg-white focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700">Memory</label>
                                <input
                                    type="text"
                                    name="memory_category"
                                    value={formData.memory_category}
                                    onChange={handleChange}
                                    className="mt-2 block w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm focus:border-blue-500 focus:bg-white focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700">Storage</label>
                                <input
                                    type="text"
                                    name="storage_category"
                                    value={formData.storage_category}
                                    onChange={handleChange}
                                    className="mt-2 block w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm focus:border-blue-500 focus:bg-white focus:outline-none"
                                />
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <input
                                id="is_active"
                                name="is_active"
                                type="checkbox"
                                checked={formData.is_active}
                                onChange={handleChange}
                                className="h-5 w-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                            />
                            <label htmlFor="is_active" className="text-sm text-slate-700">
                                Active server
                            </label>
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row">
                            <button
                                type="submit"
                                disabled={submitting}
                                className="inline-flex items-center justify-center rounded-2xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {submitting ? 'Saving...' : 'Save Server'}
                            </button>
                            <Link
                                href={route('servers.index')}
                                className="inline-flex items-center justify-center rounded-2xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                            >
                                Cancel
                            </Link>
                        </div>

                        {Object.keys(errors).length > 0 && (
                            <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                                Please fix the fields highlighted above.
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
