import React from 'react';
import TopStrip from '@/Components/TopStrip';

export default function GuestLayout({ children }) {
    return (
        <div className="relative min-h-screen flex flex-col items-center pb-32 overflow-hidden bg-slate-50">
            <TopStrip />

            <div className="absolute inset-0 bg-[url('/images/9ff6c6f9-5f3f-4f6f-a3bd-94ea4a586e30.jpg')] bg-no-repeat bg-center bg-cover opacity-20 pointer-events-none" aria-hidden="true" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(59,130,246,0.14),_transparent_22%),radial-gradient(circle_at_bottom_left,_rgba(113,63,245,0.09),_transparent_25%)]" aria-hidden="true" />

            <main className="relative z-20 w-full max-w-4xl px-4 sm:px-6 lg:px-8 mt-6">
                <div className="mx-auto w-full bg-white border border-slate-200 shadow-2xl shadow-slate-900/10 rounded-[32px] overflow-hidden">
                    <div className="p-8 sm:p-10 lg:p-12 border border-slate-200 bg-white/95 backdrop-blur-xl shadow-inner shadow-slate-900/5">
                        {children}
                    </div>
                </div>
            </main>
        </div>
    );
}