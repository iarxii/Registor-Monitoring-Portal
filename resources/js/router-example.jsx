// Example React Router setup (optional) — for apps that use react-router-dom instead of Inertia
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './Layouts/MainLayout';
import Dashboard from './Pages/Dashboard/Dashboard';
import ServerList from './Pages/Servers/ServerList';
import CreateServer from './Pages/Servers/CreateServer';
import EditServer from './Pages/Servers/EditServer';
import UptimeLogs from './Pages/Monitoring/UptimeLogs';
import BackupLogs from './Pages/Monitoring/BackupLogs';

function RequireAdmin({ user, children }) {
  if (!user || user.role !== 'admin') {
    return <Navigate to="/dashboard" replace />;
  }
  return children;
}

export default function AppRouter({ user }) {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout><Dashboard /></MainLayout>} />
        <Route path="/dashboard" element={<MainLayout><Dashboard /></MainLayout>} />
        <Route path="/servers" element={<MainLayout><ServerList /></MainLayout>} />
        <Route path="/servers/create" element={<RequireAdmin user={user}><MainLayout><CreateServer /></MainLayout></RequireAdmin>} />
        <Route path="/servers/:id/edit" element={<RequireAdmin user={user}><MainLayout><EditServer /></MainLayout></RequireAdmin>} />
        <Route path="/uptime-logs" element={<MainLayout><UptimeLogs /></MainLayout>} />
        <Route path="/backup-logs" element={<MainLayout><BackupLogs /></MainLayout>} />
      </Routes>
    </BrowserRouter>
  );
}
