import React from 'react';
import MainLayout from '@/Layouts/MainLayout';
import { usePage } from '@inertiajs/react';

export default function AuthenticatedLayout({ header, children }) {
    const user = usePage().props.auth?.user || null;

    return (
        <MainLayout header={header}>
            {children}
        </MainLayout>
    );
}