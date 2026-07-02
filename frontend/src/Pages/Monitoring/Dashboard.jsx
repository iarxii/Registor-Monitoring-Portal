import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import KpiCard from '@/Components/KpiCard';
import LineChart from '@/Components/Charts/LineChart';
import BarChart from '@/Components/Charts/BarChart';
import PieChart from '@/Components/Charts/PieChart';

export default function MonitoringDashboard({ stats = {}, topServers = [] }) {
    const [activeTab, setActiveTab] = useState('charts');
    const [activeChart, setActiveChart] = useState('uptime');

    const uptimeChartData = {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [
            {
                label: 'BMDH Uptime',
                data: [98, 99, 97, 99, 98, 100, 99],
                borderColor: 'rgb(16, 185, 129)',
                backgroundColor: 'rgba(16, 185, 129, 0.14)',
                fill: true,
                tension: 0.35,
            },
            {
                label: 'SBAH Uptime',
                data: [96, 97, 96, 98, 97, 99, 98],
                borderColor: 'rgb(79, 70, 229)',
                backgroundColor: 'rgba(79, 70, 229, 0.14)',
                fill: true,
                tension: 0.35,
            },
        ],
    };

    const backupChartData = {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [
            {
                label: 'Backups Completed',
                data: [4, 6, 5, 7, 6, 8, 9],
                backgroundColor: 'rgba(79, 70, 229, 0.85)',
                borderColor: 'rgb(79, 70, 229)',
                borderWidth: 1,
            },
        ],
    };

    const incidentPieData = {
        labels: ['Resolved', 'In Progress', 'Open'],
        datasets: [
            {
                data: [62, 22, 16],
                backgroundColor: ['rgba(14, 165, 233, 0.85)', 'rgba(234, 179, 8, 0.85)', 'rgba(239, 68, 68, 0.85)'],
                hoverOffset: 8,
            },
        ],
    };

    const chartMap = {
        uptime: {
            title: 'Weekly Uptime Trend',
            chart: <LineChart data={uptimeChartData} title="Server uptime by day" height={340} />,
        },
        backups: {
            title: 'Backup Activity',
            chart: <BarChart data={backupChartData} title="Backup jobs completed" height={340} />,
        },
        incidents: {
            title: 'Incident Breakdown',
            chart: <PieChart data={incidentPieData} title="Incident status distribution" height={340} />,
        },
    };

    const summaryCards = [
        {
            title: 'Servers Tracking',
            value: stats.total_servers ?? 0,
            subtitle: `${stats.active_servers ?? 0} Active`,
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 13h2v-2H3v2zm4 0h14v-2H7v2zm0 8h14v-2H7v2zm0-16h14V3H7v2zM3 5h2V3H3v2zm0 8h2V9H3v4z" />
                </svg>
            ),
            borderClass: 'border-blue-500',
            iconBg: 'bg-blue-50',
            iconColor: 'text-blue-600',
            indicatorDir: 'up',
            indicatorValue: `${stats.uptime_rate ?? 0}%`,
            indicatorLabel: 'overall uptime',
        },
        {
            title: 'Overall Uptime',
            value: `${stats.uptime_rate ?? 0}%`,
            subtitle: 'Service availability',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
            borderClass: 'border-emerald-500',
            iconBg: 'bg-emerald-50',
            iconColor: 'text-emerald-600',
            indicatorDir: 'up',
            indicatorValue: `${stats.backup_success_rate ?? 0}%`,
            indicatorLabel: 'backup success',
        },
        {
            title: 'Backup Success Rate',
            value: `${stats.backup_success_rate ?? 0}%`,
            subtitle: 'Successful backups',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 1.567-3 3.5s1.343 3.5 3 3.5 3-1.567 3-3.5S13.657 8 12 8zm0 7.5c-2.485 0-4.5-2.315-4.5-5.5S9.515 4.5 12 4.5 16.5 6.815 16.5 10 14.485 15.5 12 15.5z" />
                </svg>
            ),
            borderClass: 'border-purple-500',
            iconBg: 'bg-purple-50',
            iconColor: 'text-purple-600',
            detail: 'Backup reliability metric',
        },
        {
            title: 'Failed Backups',
            value: stats.failed_backups ?? 0,
            subtitle: 'Backup failures',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M6.343 6.343l11.314 11.314" />
                </svg>
            ),
            borderClass: 'border-red-500',
            iconBg: 'bg-red-50',
            iconColor: 'text-red-600',
            indicatorDir: 'down',
            indicatorValue: `${stats.failed_backups ?? 0} failed`,
            indicatorLabel: 'resolve quickly',
        },
    ];

    return (
        <AuthenticatedLayout
            header={
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-gray-900 me-4">Server Monitoring Dashboard</h1>
                    <Link
                        href={route('servers.index')}
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-base font-semibold text-white transition hover:bg-blue-700"
                    >
                        Manage Servers
                    </Link>
                </div>
            }
        >
            <Head title="Monitoring Dashboard" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="rounded-3xl border border-slate-200 bg-white shadow-xl overflow-hidden">
                    <div className="border-b border-slate-700 bg-slate-800 px-6 py-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                        <div className="flex items-center gap-3">
                            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-700 text-slate-100 shadow-sm shadow-slate-900/20">
                                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M4 6h16M4 12h16M4 18h16" />
                                    <path d="M4 6l4-4m0 0l4 4M8 2v4" />
                                    <path d="M12 18l4 4m0 0l4-4M20 18v4" />
                                </svg>
                            </span>
                            <div>
                                <h2 className="text-lg font-semibold text-slate-100">Dashboard</h2>
                                <p className="mt-1 text-sm text-slate-300">Switch between charts, KPIs, and server details.</p>
                            </div>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {[
                                { id: 'charts', label: 'Analytics' },
                                { id: 'summary', label: 'Performance' },
                                { id: 'servers', label: 'Server Logs' },
                            ].map((tab) => (
                                <button
                                    key={tab.id}
                                    type="button"
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`rounded-full px-4 py-2 text-sm font-semibold transition ${activeTab === tab.id ? 'bg-indigo-600 text-white shadow' : 'bg-transparent text-white/80 hover:text-white'}`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="p-6">
                        {activeTab === 'charts' && (
                            <div className="space-y-6">
                                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                                    <div>
                                        <h3 className="text-lg font-semibold text-slate-900">Performance charts</h3>
                                        <p className="mt-1 text-sm text-slate-500">Sample time-series data shows uptime, backup activity, and incident trends.</p>
                                    </div>
                                    <div className="inline-flex rounded-full bg-slate-100 p-1">
                                        {['uptime', 'backups', 'incidents'].map((type) => (
                                            <button
                                                key={type}
                                                type="button"
                                                onClick={() => setActiveChart(type)}
                                                className={`px-4 py-2 text-sm font-semibold transition ${activeChart === type ? 'rounded-full bg-indigo-600 text-white shadow' : 'text-slate-600 hover:text-slate-900'}`}
                                            >
                                                {type === 'uptime' ? 'Uptime' : type === 'backups' ? 'Backups' : 'Incidents'}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
                                    {chartMap[activeChart].chart}
                                </div>
                                <div className="grid gap-6 lg:grid-cols-2">
                                    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                                        <h4 className="text-base font-semibold text-slate-900">Weekly backup cadence</h4>
                                        <p className="mt-2 text-sm text-slate-500">Mock weekly backup completion counts.</p>
                                        <div className="mt-5">
                                            <BarChart data={backupChartData} title="Weekly backup volume" height={260} />
                                        </div>
                                    </div>
                                    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                                        <h4 className="text-base font-semibold text-slate-900">Incident status mix</h4>
                                        <p className="mt-2 text-sm text-slate-500">Resolved, in-progress, and open issue distribution.</p>
                                        <div className="mt-5">
                                            <PieChart data={incidentPieData} title="Incident distribution" height={260} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'summary' && (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                {summaryCards.map((card, index) => (
                                    <KpiCard
                                        key={index}
                                        title={card.title}
                                        value={card.value}
                                        subtitle={card.subtitle}
                                        icon={card.icon}
                                        iconBg={card.iconBg}
                                        iconColor={card.iconColor}
                                        accentClass={card.borderClass}
                                        indicatorDir={card.indicatorDir}
                                        indicatorValue={card.indicatorValue}
                                        indicatorLabel={card.indicatorLabel}
                                        detail={card.detail}
                                    />
                                ))}
                            </div>
                        )}

                        {activeTab === 'servers' && (
                            <div className="rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden">
                                <div className="px-6 py-5 border-b border-slate-200">
                                    <h3 className="text-lg font-medium text-slate-900">Uptime & Backups Per Server</h3>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="min-w-full divide-y divide-slate-200">
                                        <thead className="bg-slate-50">
                                            <tr>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Server Name</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Environment</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Uptime Rate</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Failed Backups</th>
                                            </tr>
                                        </thead>
                                        <tbody className="bg-white divide-y divide-slate-200">
                                            {topServers.map((server) => (
                                                <tr key={server.id}>
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        <div className="font-medium text-slate-900">{server.name}</div>
                                                        <div className="text-sm text-slate-500">{server.ip_address}</div>
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        <span className="capitalize px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-slate-100 text-slate-800">
                                                            {server.environment}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap font-semibold text-emerald-600">
                                                        {server.uptime_rate}%
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        {server.failed_backups > 0 ? (
                                                            <span className="text-rose-600 font-bold">{server.failed_backups} Failed</span>
                                                        ) : (
                                                            <span className="text-slate-500">0</span>
                                                        )}
                                                    </td>
                                                </tr>
                                            ))}
                                            {topServers.length === 0 && (
                                                <tr>
                                                    <td colSpan="4" className="text-center py-6 text-slate-500">No servers configured.</td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}