<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\Server;
use App\Models\UptimeLog;
use App\Models\BackupLog;

class SimulateMonitoringLogs extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'monitoring:simulate';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Simulate automated ping logging for active servers';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $servers = Server::where('is_active', true)->get();
        if ($servers->isEmpty()) {
            $this->info('No active servers to monitor.');
            return;
        }

        foreach ($servers as $server) {
            // Uptime simulation (90% up, 10% down)
            $isUp = rand(1, 10) > 1;
            UptimeLog::create([
                'server_id' => $server->id,
                'status' => $isUp ? 'up' : 'down',
                'checked_at' => now(),
                'response_time_ms' => $isUp ? rand(20, 200) : null,
                'notes' => $isUp ? 'OK' : 'Connection timeout'
            ]);

            // Database backup simulation for prod servers (95% success, 5% failure)
            if ($server->environment === 'production' && rand(1, 10) > 8) { // run roughly 20% of the checks
                $success = rand(1, 20) > 1;
                BackupLog::create([
                    'server_id' => $server->id,
                    'database_type' => 'mysql',
                    'status' => $success ? 'success' : 'failure',
                    'size_mb' => $success ? rand(50, 500) : 0,
                    'file_path' => $success ? '/backups/' . $server->id . '_' . time() . '.sql' : null,
                    'completed_at' => now(),
                    'notes' => $success ? 'Backup completed successfully.' : 'Disk space error.'
                ]);
            }
        }

        $this->info('Successfully simulated monitoring logs for all active servers.');
    }
}
