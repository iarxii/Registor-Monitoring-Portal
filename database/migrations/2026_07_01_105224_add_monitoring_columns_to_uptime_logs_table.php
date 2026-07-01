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
            $table->integer('response_time_ms')->nullable()->after('checked_at');
            $table->text('notes')->nullable()->after('response_time_ms');
            $table->text('error_message')->nullable()->after('notes');
            $table->string('status_code')->nullable()->after('error_message');
            $table->string('probe_type')->nullable()->after('status_code');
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
