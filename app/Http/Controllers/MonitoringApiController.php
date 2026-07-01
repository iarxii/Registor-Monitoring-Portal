<?php

namespace App\Http\Controllers;

use App\Models\Server;
use App\Models\UptimeLog;

class MonitoringApiController extends Controller
{
    public function index()
    {
        $servers = Server::with(['uptimeLogs' => function ($query) {
            $query->latest('checked_at')->limit(5);
        }])->get()->map(function ($server) {
            $latest = $server->uptimeLogs->first();

            return [
                'id' => $server->id,
                'name' => $server->name,
                'status' => $latest?->status ?? 'unknown',
                'last_checked_at' => $latest?->checked_at,
                'probe_type' => $latest?->probe_type,
                'notes' => $latest?->notes,
            ];
        });

        return response()->json($servers);
    }

    public function logs()
    {
        $logs = UptimeLog::with('server')->latest('checked_at')->take(50)->get();

        return response()->json($logs);
    }
}
