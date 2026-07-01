<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('uptime_logs', function (Blueprint $table) {
            if (! Schema::hasColumn('uptime_logs', 'response_time_ms')) {
                $table->integer('response_time_ms')->nullable()->after('checked_at');
            }
            if (! Schema::hasColumn('uptime_logs', 'notes')) {
                $table->text('notes')->nullable()->after('response_time_ms');
            }
            if (! Schema::hasColumn('uptime_logs', 'error_message')) {
                $table->text('error_message')->nullable()->after('notes');
            }
            if (! Schema::hasColumn('uptime_logs', 'status_code')) {
                $table->string('status_code')->nullable()->after('error_message');
            }
            if (! Schema::hasColumn('uptime_logs', 'probe_type')) {
                $table->string('probe_type')->nullable()->after('status_code');
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('uptime_logs', function (Blueprint $table) {
            $table->dropColumn(['response_time_ms', 'notes', 'error_message', 'status_code', 'probe_type']);
        });
    }
};
