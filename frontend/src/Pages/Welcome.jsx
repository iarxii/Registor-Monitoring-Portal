import React from 'react';
import { Link, Head } from '@inertiajs/react';
import TopStrip from '@/Components/TopStrip';
import Footer from '@/Components/Footer';

const logoUrl = '/images/gdoh_coa_3d.png';
const gdohLogo = '/images/gauteng-health_12_orig.jpg';

// SVG Icon Components for a professional look
const MonitorIcon = ({ className = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25m18 0A2.25 2.25 0 0 0 18.75 3H5.25A2.25 2.25 0 0 0 3 5.25m18 0V12a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 12V5.25" />
    </svg>
);

const SurgicalIcon = ({ className = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5v9m4.5-4.5h-9" />
    </svg>
);

const ArrowRightIcon = ({ className = "w-4 h-4" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
);

const LoginIcon = ({ className = "w-4 h-4" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15M12 9l-3 3m0 0 3 3m-3-3h12.75" />
    </svg>
);


const RegisterIcon = ({ className = "w-4 h-4" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0ZM3 19.235v-.11a6.375 6.375 0 0 1 12.75 0v.109A12.318 12.318 0 0 1 9.374 21c-2.331 0-4.512-.645-6.374-1.765Z" />
    </svg>
);

const DashboardIcon = ({ className = "w-4 h-4" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
    </svg>
);

export default function Welcome({ auth, laravelVersion, phpVersion }) {
    return (
        <>
            <Head title="GDoH ICT Server Management Tracking Portal" />
            <div className="relative min-h-screen  from-slate-50 via-slate-100 to-indigo-50 overflow-hidden flex flex-col bg-white">
                <TopStrip />

                {/* Decorative subtle SVG backgrounds */}
                {/* <svg className="pointer-events-none absolute left-0 top-0 mt-16 ml-[-80px] opacity-20" width="480" height="480" viewBox="0 0 480 480" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                    <circle cx="240" cy="240" r="220" fill="url(#a)" />
                    <defs>
                        <radialGradient id="a" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(240 240) scale(1)">
                            <stop stopColor="#7C3AED" stopOpacity="0.18" />
                            <stop offset="1" stopColor="#6366F1" stopOpacity="0" />
                        </radialGradient>
                    </defs>
                </svg>
                <svg className="pointer-events-none absolute right-0 bottom-0 mb-[-120px] mr-[-120px] opacity-15" width="560" height="560" viewBox="0 0 560 560" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                    <circle cx="280" cy="280" r="200" fill="url(#b)" />
                    <defs>
                        <radialGradient id="b" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(280 280) scale(1)">
                            <stop stopColor="#2563EB" stopOpacity="0.14" />
                            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
                        </radialGradient>
                    </defs>
                </svg> */}


                {/* <div className="absolute inset-0 bg-[url('/images/f2393692-e537-433b-98d1-f74303152103.jpg')] bg-no-repeat bg-center opacity-15 pointer-events-none" aria-hidden="true" /> */}
                {/* <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_rgba(59,130,246,0.08),_transparent_30%),radial-gradient(circle_at_top_right,_rgba(124,58,237,0.06),_transparent_25%)]" aria-hidden="true" /> */}
                <div className="absolute inset-0 bg-[url('/images/9ff6c6f9-5f3f-4f6f-a3bd-94ea4a586e30.jpg')] bg-no-repeat bg-right-topz bg-cover opacity-10 pointer-events-none" aria-hidden="true" />


                {/* Navigation */}
                <nav className="absolute top-0 right-0 p-6 z-10">
                    {auth.user ? (
                        <Link
                            href={route('monitoring.dashboard')}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 shadow-sm hover:shadow"
                        >
                            <DashboardIcon className="w-4 h-4" />
                            <span>Dashboard</span>
                        </Link>
                    ) : (
                        <div className="flex items-center space-x-4">
                            <Link
                                href={route('login')}
                                className="inline-flex items-center gap-1.5 px-3 py-2 text-slate-600 hover:text-blue-600 font-medium transition-colors"
                            >
                                <LoginIcon className="w-4 h-4" />
                                <span>Log in</span>
                            </Link>
                            <Link
                                href={route('register')}
                                className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 shadow-sm hover:shadow"
                            >
                                <RegisterIcon className="w-4 h-4" />
                                <span>Register</span>
                            </Link>
                        </div>
                    )}
                </nav>

                {/* Hero Section */}
                <div className="flex-1 pt-28 pb-16 px-4 sm:px-6 lg:px-8">
                    <div className="max-w-5xl mx-auto text-center">
                        <div className="mb-6 flex justify-center">
                            {/* Custom logo from public/images/logo.png */}
                            <img
                                src={gdohLogo}
                                alt="Register Monitoring Portal Logo"
                                className="h-[100px] w-auto object-contain rounded-xl"
                            />
                        </div>
                        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-800 mb-4">
                            Welcome to{' '}
                            <span className="text-blue-600 bg-blue-50 px-3 py-1 rounded-xl inline-block">
                                GDoH Server Management Tracking Portal
                            </span>
                        </h1>
                        <p className="text-lg sm:text-xl text-slate-500 mb-8 max-w-2xl mx-auto">
                            Centralized oversight for healthcare system performance and operational continuity.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <Link
                                href={route('login')}
                                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-all duration-200 shadow-xl shadow-blue-200/30 text-base font-semibold group"
                            >
                                <span>Sign In</span>
                                <LoginIcon className="w-4 h-4" />
                            </Link>
                            <Link
                                href={route('register')}
                                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-blue-600 rounded-full hover:bg-slate-50 transition-all duration-200 border border-slate-200 shadow-xl text-base font-semibold"
                            >
                                <span>Request Access</span>
                                <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
                    <div className="rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-xl backdrop-blur-sm">
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            <div className="rounded-3xl border border-slate-100 bg-slate-50/90 p-5">
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-sm shadow-blue-600/10 mb-4">
                                    <DashboardIcon className="w-6 h-6" />
                                </div>
                                <p className="text-sm font-semibold text-slate-900">Always-on server registry</p>
                                <p className="mt-2 text-sm text-slate-500">Automatically captures every server in your environment without manual onboarding.</p>
                            </div>
                            <div className="rounded-3xl border border-slate-100 bg-slate-50/90 p-5">
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-sm shadow-emerald-600/10 mb-4">
                                    <LoginIcon className="w-6 h-6" />
                                </div>
                                <p className="text-sm font-semibold text-slate-900">Secure access control</p>
                                <p className="mt-2 text-sm text-slate-500">Admin and user access is preserved across the portal so teams get the right level of control.</p>
                            </div>
                            <div className="rounded-3xl border border-slate-100 bg-slate-50/90 p-5">
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-sm shadow-indigo-600/10 mb-4">
                                    <ArrowRightIcon className="w-6 h-6" />
                                </div>
                                <p className="text-sm font-semibold text-slate-900">Fast response</p>
                                <p className="mt-2 text-sm text-slate-500">Navigate quickly to dashboards, logs, and server management with clean UI and intuitive controls.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <Footer />
            </div>
        </>
    );
}