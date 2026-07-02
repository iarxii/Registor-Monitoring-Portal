<?php

use App\Http\Controllers\MonitoringApiController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\MonitoringLogController;
use App\Http\Controllers\ServerController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::middleware('auth')->group(function () {
    // ... existing routes ...
    
    // Backup download route
    Route::get('/monitoring/{monitoringLog}/download-backup', 
        [MonitoringLogController::class, 'downloadBackup'])
        ->name('monitoring.download-backup');
});

Route::middleware('auth')->group(function () {
    // ... existing routes ...
    
    // Advanced dashboard routes
    Route::get('/monitoring/advanced-dashboard', [MonitoringLogController::class, 'advancedDashboard'])
        ->name('monitoring.advanced-dashboard');
    
    // API endpoint for dashboard data
    Route::get('/api/monitoring/dashboard-data', [MonitoringLogController::class, 'getDashboardData'])
        ->name('api.monitoring.dashboard-data');
});

// Redirect dashboard to monitoring dashboard
Route::get('/dashboard', function () {
    return redirect()->route('monitoring.dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    // Monitoring Routes
    Route::get('/monitoring/dashboard', [MonitoringLogController::class, 'dashboard'])->name('monitoring.dashboard');
    Route::resource('monitoring', MonitoringLogController::class);

    // Frontend React Views via Inertia
    Route::get('/servers', function () { return Inertia::render('Servers/Index'); })->name('servers.index');
    Route::get('/servers/create', function () { return Inertia::render('Servers/Create'); })->name('servers.create');
    Route::get('/servers/{id}', function ($id) { return Inertia::render('Servers/Show', ['id' => $id]); })->name('servers.show');
    Route::get('/servers/{id}/edit', function ($id) { return Inertia::render('Servers/Edit', ['id' => $id]); })->name('servers.edit');
    Route::get('/servers/manage', function () { return Inertia::render('Servers/Index'); })->name('servers.manage');

    // Uptime and Backup logs views
    Route::get('/uptime-logs', function () { return Inertia::render('Monitoring/UptimeLogs'); })->name('uptime.logs');
    Route::get('/backup-logs', function () { return Inertia::render('Monitoring/BackupLogs'); })->name('backup.logs');

    // Monitoring API Routes
    Route::get('/api/monitoring/status', [MonitoringApiController::class, 'index'])->name('api.monitoring.status');
    Route::get('/api/monitoring/logs', [MonitoringApiController::class, 'logs'])->name('api.monitoring.logs');

    Route::get('/audit-logs', [AdminController::class, 'auditLogs'])->name('admin.audit-logs');
    Route::get('/admin/users', [AdminController::class, 'users'])->name('admin.users');
    Route::post('/admin/users/{user}/role', [AdminController::class, 'updateUserRole'])->name('admin.users.role');

    // Dynamic Server Management API Routes
    Route::prefix('api')->group(function () {
        Route::get('/servers', [ServerController::class, 'index'])->name('api.servers.index');
        Route::post('/servers', [ServerController::class, 'store'])->name('api.servers.store');
        Route::get('/servers/{server}', [ServerController::class, 'show'])->name('api.servers.show');
        Route::put('/servers/{server}', [ServerController::class, 'update'])->name('api.servers.update');
        Route::delete('/servers/{server}', [ServerController::class, 'destroy'])->name('api.servers.destroy');
    });
});

require __DIR__.'/auth.php';