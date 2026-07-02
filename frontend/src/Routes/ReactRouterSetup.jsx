/**
 * Example React Router setup for a standalone SPA.
 * This file demonstrates the requested route structure and admin guard.
 *
 * Note: this example requires react-router-dom to be installed and is
 * provided as a reference for a React Router migration path.
 */
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '@/Layouts/MainLayout';
import MonitoringDashboard from '@/Pages/Monitoring/Dashboard';
import ServerList from '@/Pages/Servers/Index';
import CreateServer from '@/Pages/Servers/Create';
import EditServer from '@/Pages/Servers/Edit';
import UptimeLogs from '@/Pages/Monitoring/Index';
import BackupLogs from '@/Pages/Monitoring/Index';

function AdminRoute({ user, children }) {
    return user?.role === 'admin' ? children : <Navigate to="/dashboard" replace />;
}

export default function AppRoutes({ user }) {
    return (
        <BrowserRouter>
            <MainLayout>
                <Routes>
                    <Route path="/dashboard" element={<MonitoringDashboard />} />
                    <Route path="/servers" element={<ServerList />} />
                    <Route
                        path="/servers/create"
                        element={
                            <AdminRoute user={user}>
                                <CreateServer />
                            </AdminRoute>
                        }
                    />
                    <Route
                        path="/servers/:id/edit"
                        element={
                            <AdminRoute user={user}>
                                <EditServer />
                            </AdminRoute>
                        }
                    />
                    <Route path="/uptime-logs" element={<UptimeLogs />} />
                    <Route path="/backup-logs" element={<BackupLogs />} />
                    <Route path="*" element={<Navigate to="/dashboard" replace />} />
                </Routes>
            </MainLayout>
        </BrowserRouter>
    );
}
