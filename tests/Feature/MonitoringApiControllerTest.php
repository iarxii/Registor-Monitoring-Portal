<?php

namespace Tests\Feature;

use App\Models\Server;
use App\Models\UptimeLog;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class MonitoringApiControllerTest extends TestCase
{
    use RefreshDatabase;

    public function test_authenticated_user_can_fetch_monitoring_status_and_logs(): void
    {
        $user = User::factory()->create();
        $server = Server::create([
            'name' => 'Core App',
            'ip_address' => '127.0.0.1',
            'environment' => 'production',
            'location' => 'SBAH',
            'cpu_class' => 'medium',
            'memory_category' => 'medium',
            'storage_category' => 'medium',
            'is_active' => true,
            'check_type' => 'http',
            'check_url' => 'https://example.com',
            'port' => 443,
            'timeout_seconds' => 5,
            'expected_status_code' => 200,
        ]);

        UptimeLog::create([
            'server_id' => $server->id,
            'status' => 'up',
            'checked_at' => now(),
            'captured_by' => 'system',
            'response_time_ms' => 120,
            'notes' => 'Healthy',
            'error_message' => null,
            'status_code' => 200,
            'probe_type' => 'http',
        ]);

        $this->actingAs($user);

        $statusResponse = $this->getJson('/api/monitoring/status');
        $statusResponse->assertOk()
            ->assertJsonFragment(['name' => 'Core App', 'status' => 'up']);

        $logsResponse = $this->getJson('/api/monitoring/logs');
        $logsResponse->assertOk()
            ->assertJsonFragment(['status' => 'up']);
    }
}
