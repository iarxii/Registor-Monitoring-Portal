<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class BackupLog extends Model
{
    /** @use HasFactory<\Database\Factories\BackupLogFactory> */
    use HasFactory;

    protected $fillable = [
        'server_id',
        'database_type',
        'status',
        'size_mb',
        'captured_at',
        'captured_by',
    ];

    protected $casts = [
        'size_mb' => 'float',
        'captured_at' => 'datetime',
    ];

    public function server()
    {
        return $this->belongsTo(Server::class);
    }
}
