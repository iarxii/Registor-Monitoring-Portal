<?php
require 'vendor/autoload.php';
$app = require 'bootstrap/app.php';
$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();
$log = App\Models\UptimeLog::latest()->first();
echo $log->status . PHP_EOL;
echo ($log->probe_type ?? 'n/a') . PHP_EOL;
echo $log->notes . PHP_EOL;
