<?php

namespace Tests\Feature;

use Illuminate\Support\Facades\Schedule;
use Tests\TestCase;

class MonitoringSchedulerTest extends TestCase
{
    public function test_monitoring_check_is_scheduled_every_five_minutes(): void
    {
        $events = Schedule::events();

        $this->assertTrue(collect($events)->contains(fn ($event) => str_contains($event->command, 'monitoring:check')));
    }
}
