<?php

namespace App\Console\Commands;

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
            UptimeLog::create(array_merge([
                'server_id' => $server->id,
            ], $result));

            $this->line(sprintf('%s -> %s', $server->name, $result['status']));
        }

        $this->info('Completed monitoring checks for all active servers.');
        return self::SUCCESS;
    }
}
