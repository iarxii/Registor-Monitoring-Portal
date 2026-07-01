<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Server extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'name',
        'ip_address',
        'environment',
        'location',
        'cpu_class',
        'memory_category',
        'storage_category',
        'is_active',
        'check_type',
        'check_url',
        'port',
        'timeout_seconds',
        'expected_status_code',
    ];

    protected $casts = [
        'is_active' => 'boolean',
    ];

    public function uptimeLogs()
    {
        return $this->hasMany(UptimeLog::class);
    }

    public function backupLogs()
    {
        return $this->hasMany(BackupLog::class);
    }
}
