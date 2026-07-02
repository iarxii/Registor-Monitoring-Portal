import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function MonitoringDashboard({ stats = {}, topServers = [] }) {
    return (
        <AuthenticatedLayout
            header={
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-gray-900">System Monitoring Dashboard</h1>
                    <Link
                        href={route('servers.index')}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                    >
                        Manage Servers
                    </Link>
                </div>
            }
        >
            <Head title="Monitoring Dashboard" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
                {/* Global Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-blue-500">
                        <div className="text-gray-500 text-sm font-medium">Servers Tracking</div>
                        <div className="mt-2 flex justify-between items-end">
                            <div className="text-3xl font-bold text-gray-900">{stats.total_servers}</div>
                            <div className="text-sm text-gray-500">{stats.active_servers} Active</div>
                        </div>
                    </div>
                    
                    <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-emerald-500">
                        <div className="text-gray-500 text-sm font-medium">Overall Uptime</div>
                        <div className="mt-2 text-3xl font-bold text-gray-900">{stats.uptime_rate}%</div>
                    </div>
                    
                    <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-purple-500">
                        <div className="text-gray-500 text-sm font-medium">Backup Success Rate</div>
                        <div className="mt-2 text-3xl font-bold text-gray-900">{stats.backup_success_rate}%</div>
                    </div>
                    
                    <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-red-500">
                        <div className="text-gray-500 text-sm font-medium">Failed Backups</div>
                        <div className="mt-2 text-3xl font-bold text-red-600">{stats.failed_backups}</div>
                    </div>
                </div>

                {/* Per Server Stats */}
                <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                    <div className="px-6 py-5 border-b border-gray-200">
                        <h3 className="text-lg font-medium text-gray-900">Uptime & Backups Per Server</h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Server Name</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Environment</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Uptime Rate</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Failed Backups</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {topServers.map((server) => (
                                    <tr key={server.id}>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="font-medium text-gray-900">{server.name}</div>
                                            <div className="text-sm text-gray-500">{server.ip_address}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="capitalize px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">
                                                {server.environment}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap font-semibold text-emerald-600">
                                            {server.uptime_rate}%
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {server.failed_backups > 0 ? (
                                                <span className="text-red-600 font-bold">{server.failed_backups} Failed</span>
                                            ) : (
                                                <span className="text-gray-500">0</span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                                {topServers.length === 0 && (
                                    <tr>
                                        <td colSpan="4" className="text-center py-6 text-gray-500">No servers configured.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}