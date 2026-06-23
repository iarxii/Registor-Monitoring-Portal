<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class UptimeLog extends Model
{
    /** @use HasFactory<\Database\Factories\UptimeLogFactory> */
    use HasFactory;

    protected $fillable = [
        'server_id',
        'status',
        'checked_at',
        'captured_by',
    ];

    protected $casts = [
        'checked_at' => 'datetime',
    ];

    public function server()
    {
        return $this->belongsTo(Server::class);
    }
}
