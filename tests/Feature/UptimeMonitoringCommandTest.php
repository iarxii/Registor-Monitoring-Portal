<?php

namespace Tests\Feature;

use App\Models\Incident;
use App\Models\Notification;
use App\Models\Server;
use App\Models\UptimeLog;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class UptimeMonitoringCommandTest extends TestCase
{
    use RefreshDatabase;

    public function test_it_creates_an_incident_and_notification_for_a_failed_probe(): void
    {
        $server = Server::create([
            'name' => 'Test Server',
            'ip_address' => '203.0.113.1',
            'environment' => 'sandbox',
            'location' => 'Test Lab',
            'is_active' => true,
            'check_type' => 'tcp',
            'port' => 81,
            'timeout_seconds' => 1,
        ]);

        $this->artisan('monitoring:check')->assertExitCode(0);

        $this->assertTrue(UptimeLog::where('server_id', $server->id)->exists());
        $this->assertDatabaseHas('uptime_logs', [
            'server_id' => $server->id,
            'status' => 'down',
        ]);
        $this->assertDatabaseHas('incidents', [
            'status' => 'open',
        ]);
        $this->assertDatabaseHas('monitoring_notifications', [
            'type' => 'alert',
            'priority' => 'high',
        ]);
    }
}
