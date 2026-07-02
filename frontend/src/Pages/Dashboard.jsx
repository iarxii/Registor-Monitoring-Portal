import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import KpiCard from '@/Components/KpiCard';
import LineChart from '@/Components/Charts/LineChart';
import BarChart from '@/Components/Charts/BarChart';
import PieChart from '@/Components/Charts/PieChart';

export default function Dashboard({ stats }) {
    const [activeChart, setActiveChart] = useState('uptime');

    const uptimeChartData = {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [
            {
                label: 'BMDH Uptime %',
                data: [98, 99, 97, 99, 98, 100, 99],
                borderColor: 'rgb(59, 130, 246)',
                backgroundColor: 'rgba(59, 130, 246, 0.14)',
                fill: true,
                tension: 0.35,
            },
            {
                label: 'SBAH Uptime %',
                data: [96, 97, 96, 98, 97, 99, 98],
                borderColor: 'rgb(139, 92, 246)',
                backgroundColor: 'rgba(139, 92, 246, 0.14)',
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
                data: [12, 16, 15, 18, 14, 17, 20],
                backgroundColor: 'rgba(16, 185, 129, 0.85)',
                borderColor: 'rgb(16, 185, 129)',
                borderWidth: 1,
            },
        ],
    };

    const incidentPieData = {
        labels: ['Resolved', 'In Progress', 'Open'],
        datasets: [
            {
                data: [65, 20, 15],
                backgroundColor: ['rgba(59, 130, 246, 0.85)', 'rgba(249, 115, 22, 0.85)', 'rgba(239, 68, 68, 0.85)'],
                hoverOffset: 8,
            },
        ],
    };

    const chartMap = {
        uptime: {
            title: 'Weekly Uptime Trend',
            chart: <LineChart data={uptimeChartData} title="Server uptime by day" height={350} />,
        },
        backups: {
            title: 'Backup Activity',
            chart: <BarChart data={backupChartData} title="Backups completed this week" height={350} />,
        },
        incidents: {
            title: 'Incident Breakdown',
            chart: <PieChart data={incidentPieData} title="Incident status share" height={350} />,
        },
    };

    const statistics = [
        {
            name: 'Total FBUs',
            value: stats?.totalFBUs ?? 24,
            subtitle: 'Current FBUs',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
            ),
            borderClass: 'border-blue-500',
            iconBg: 'bg-blue-50',
            iconColor: 'text-blue-600',
            indicatorDir: 'up',
            indicatorValue: '+12%',
            indicatorLabel: 'vs last month',
        },
        {
            name: 'Active FBUs',
            value: stats?.activeFBUs ?? 18,
            subtitle: 'Currently active',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
            borderClass: 'border-emerald-500',
            iconBg: 'bg-emerald-50',
            iconColor: 'text-emerald-600',
            indicatorDir: 'up',
            indicatorValue: '+15%',
            indicatorLabel: 'from last week',
        },
        {
            name: 'Surgical Cases',
            value: stats?.totalCases ?? 156,
            subtitle: 'Scheduled cases',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
            ),
            borderClass: 'border-purple-500',
            iconBg: 'bg-purple-50',
            iconColor: 'text-purple-600',
            indicatorDir: 'up',
            indicatorValue: '+9%',
            indicatorLabel: 'weekly trend',
        },
        {
            name: 'In Progress',
            value: stats?.inProgress ?? 8,
            subtitle: 'Active workflows',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
            borderClass: 'border-yellow-500',
            iconBg: 'bg-yellow-50',
            iconColor: 'text-yellow-600',
            indicatorDir: 'up',
            indicatorValue: '+8%',
            indicatorLabel: 'month over month',
        },
    ];

    const recentActivities = [
        { id: 1, user: 'Dr. Smith', action: 'created a new surgical case', time: '2 minutes ago', case: 'Appendectomy' },
        { id: 2, user: 'Dr. Johnson', action: 'completed surgery', time: '15 minutes ago', case: 'Knee Replacement' },
        { id: 3, user: 'Dr. Williams', action: 'updated FBU status', time: '1 hour ago', case: 'Maintenance' },
        { id: 4, user: 'Dr. Brown', action: 'scheduled new case', time: '2 hours ago', case: 'Cataract Surgery' },
        { id: 5, user: 'Dr. Davis', action: 'cancelled surgery', time: '3 hours ago', case: 'Gallbladder Removal' },
    ];

    return (
        <AuthenticatedLayout
            header={
                <div className="flex justify-between items-center">
                    <h2 className="font-semibold text-xl text-gray-800">Dashboard</h2>
                    <div className="flex space-x-3">
                        <Link href={route('fbu.create')} className="btn-primary">
                            Create FBU
                        </Link>
                        <Link href={route('surgical-case.create')} className="btn-primary">
                            New Case
                        </Link>
                    </div>
                </div>
            }
        >
            <Head title="Dashboard" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    {/* Welcome Banner */}
                    <div className="mb-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl shadow-lg overflow-hidden">
                        <div className="px-8 py-12 relative">
                            <div className="absolute right-0 top-0 opacity-10">
                                <svg className="w-64 h-64 text-white" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2V7zm0 8h2v2h-2v-2z"/>
                                </svg>
                            </div>
                            <div className="relative z-10">
                                <h1 className="text-3xl font-bold text-white mb-2">Welcome back, Dr. Smith!</h1>
                                <p className="text-blue-100 text-lg mb-4">Here's what's happening with your surgical cases today.</p>
                                <div className="flex space-x-4">
                                    <span className="px-3 py-1 bg-white/20 rounded-full text-white text-sm">8 cases today</span>
                                    <span className="px-3 py-1 bg-white/20 rounded-full text-white text-sm">3 in progress</span>
                                    <span className="px-3 py-1 bg-white/20 rounded-full text-white text-sm">2 scheduled</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        {statistics.map((stat, index) => (
                            <KpiCard
                                key={index}
                                title={stat.name}
                                value={stat.value}
                                subtitle={stat.subtitle}
                                icon={stat.icon}
                                iconBg={stat.iconBg}
                                iconColor={stat.iconColor}
                                accentClass={stat.borderClass}
                                indicatorDir={stat.indicatorDir}
                                indicatorValue={stat.indicatorValue}
                                indicatorLabel={stat.indicatorLabel}
                            />
                        ))}
                    </div>

                    <div className="space-y-6 mb-8">
                        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl">
                            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                                <div>
                                    <h2 className="text-lg font-semibold text-slate-900">Insights</h2>
                                    <p className="mt-1 text-sm text-slate-500">Toggle between sample charts to preview detailed time-series metrics.</p>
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

                            <div className="mt-6">
                                {chartMap[activeChart].chart}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl">
                                <h3 className="text-base font-semibold text-slate-900">Backup completion pace</h3>
                                <p className="mt-2 text-sm text-slate-500">Mock weekly volumes for completed backup jobs.</p>
                                <div className="mt-4">
                                    <BarChart data={backupChartData} title="Weekly backup volume" height={280} />
                                </div>
                            </div>

                            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl">
                                <h3 className="text-base font-semibold text-slate-900">Incident distribution</h3>
                                <p className="mt-2 text-sm text-slate-500">How incidents are trending across resolution states.</p>
                                <div className="mt-4">
                                    <PieChart data={incidentPieData} title="Incident status distribution" height={280} />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Recent Activities */}
                        <div className="lg:col-span-2">
                            <div className="card p-6">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activities</h3>
                                <div className="space-y-4">
                                    {recentActivities.map((activity) => (
                                        <div key={activity.id} className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors duration-150">
                                            <div className="flex-shrink-0">
                                                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                                                    <span className="text-blue-600 font-medium text-sm">
                                                        {activity.user.charAt(0)}
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm text-gray-900">
                                                    <span className="font-medium">{activity.user}</span>
                                                    {' '}{activity.action}{' '}
                                                    <span className="font-medium text-blue-600">{activity.case}</span>
                                                </p>
                                                <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-4 text-center">
                                    <Link href="#" className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                                        View all activities →
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="lg:col-span-1">
                            <div className="card p-6">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
                                <div className="space-y-3">
                                    <Link
                                        href={route('surgical-case.create')}
                                        className="block w-full px-4 py-3 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors duration-200 text-center font-medium"
                                    >
                                        + New Surgical Case
                                    </Link>
                                    <Link
                                        href={route('fbu.create')}
                                        className="block w-full px-4 py-3 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition-colors duration-200 text-center font-medium"
                                    >
                                        + Create FBU
                                    </Link>
                                    <Link
                                        href={route('fbu.statistics')}
                                        className="block w-full px-4 py-3 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors duration-200 text-center font-medium"
                                    >
                                        View Statistics
                                    </Link>
                                    <Link
                                        href={route('surgical-case.export')}
                                        className="block w-full px-4 py-3 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors duration-200 text-center font-medium"
                                    >
                                        Export Data
                                    </Link>
                                </div>
                            </div>

                            {/* Upcoming Cases */}
                            <div className="card p-6 mt-6">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Cases</h3>
                                <div className="space-y-3">
                                    <div className="p-3 border border-gray-100 rounded-lg">
                                        <p className="font-medium text-gray-900">Appendectomy</p>
                                        <p className="text-sm text-gray-500">Today, 14:30 • Dr. Smith</p>
                                    </div>
                                    <div className="p-3 border border-gray-100 rounded-lg">
                                        <p className="font-medium text-gray-900">Knee Replacement</p>
                                        <p className="text-sm text-gray-500">Tomorrow, 09:00 • Dr. Johnson</p>
                                    </div>
                                    <div className="p-3 border border-gray-100 rounded-lg">
                                        <p className="font-medium text-gray-900">Cataract Surgery</p>
                                        <p className="text-sm text-gray-500">Tomorrow, 11:30 • Dr. Williams</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}