<?php

namespace App\Console\Commands;

use App\Models\Incident;
use App\Models\MonitoringLog;
use App\Models\Notification;
use App\Models\Server;
use App\Models\UptimeLog;
use App\Services\ServerMonitoringService;
use Illuminate\Console\Command;

class SimulateMonitoringLogs extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'monitoring:check';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Run automated uptime checks for active servers';

    public function __construct(protected ServerMonitoringService $monitoringService)
    {
        parent::__construct();
    }

    /**
     * Execute the console command.
     */
    public function handle(): int
    {
        $servers = Server::where('is_active', true)->get();
        if ($servers->isEmpty()) {
            $this->info('No active servers to monitor.');
            return self::SUCCESS;
        }

        foreach ($servers as $server) {
            $result = $this->monitoringService->checkServer($server);
            $log = UptimeLog::create(array_merge([
                'server_id' => $server->id,
            ], $result));

            if ($result['status'] === 'down') {
                $monitoringLog = MonitoringLog::create([
                    'location' => in_array($server->location, ['BMDH', 'SBAH']) ? $server->location : 'SBAH',
                    'system_type' => 'Surgical Case',
                    'monitoring_date' => now(),
                    'monitored_by' => 'system',
                    'status' => 'down',
                    'notes' => $result['notes'],
                    'response_time_ms' => $result['response_time_ms'],
                    'error_message' => $result['error_message'],
                ]);

                $incident = Incident::where('monitoring_log_id', $monitoringLog->id)->first();
                if (! $incident) {
                    $incident = Incident::create([
                        'monitoring_log_id' => $monitoringLog->id,
                        'location' => in_array($server->location, ['BMDH', 'SBAH']) ? $server->location : 'SBAH',
                        'system_type' => 'Surgical Case',
                        'start_time' => now(),
                        'title' => 'Server down: ' . $server->name,
                        'description' => 'Automated probe reported the server as down.',
                        'severity' => 'high',
                        'status' => 'open',
                    ]);
                }

                $user = \App\Models\User::query()->first();
                if (! $user) {
                    $user = \App\Models\User::create([
                        'name' => 'System',
                        'email' => 'system@example.com',
                        'password' => bcrypt('password'),
                    ]);
                }

                Notification::create([
                    'user_id' => $user->id,
                    'title' => 'Monitoring alert',
                    'message' => 'Automated monitoring detected a downtime event for ' . $server->name,
                    'type' => 'alert',
                    'priority' => 'high',
                    'data' => ['incident_id' => $incident->id],
                    'sent_at' => now(),
                ]);
            }

            $this->line(sprintf('%s -> %s', $server->name, $result['status']));
        }

        $this->info('Completed monitoring checks for all active servers.');
        return self::SUCCESS;
    }
}
