<?php

namespace Tests\Feature;

use App\Models\AuditLog;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AdminAuditFeaturesTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_view_audit_logs_page(): void
    {
        $admin = User::factory()->create(['permissions' => ['admin']]);
        AuditLog::create([
            'action' => 'created',
            'model_type' => 'App\\Models\\MonitoringLog',
            'description' => 'Created monitoring log',
            'user_id' => $admin->id,
        ]);

        $this->actingAs($admin)->get('/audit-logs')->assertOk();
    }

    public function test_admin_can_update_user_role(): void
    {
        $admin = User::factory()->create(['permissions' => ['admin']]);
        $user = User::factory()->create(['permissions' => []]);

        $this->actingAs($admin)
            ->postJson("/admin/users/{$user->id}/role", ['role' => 'admin'])
            ->assertOk();

        $user->refresh();
        $this->assertContains('admin', $user->permissions ?? []);
    }
}
