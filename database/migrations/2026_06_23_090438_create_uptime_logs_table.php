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
        Schema::create('uptime_logs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('server_id')->constrained()->onDelete('cascade');
            $table->enum('status', ['up', 'down']);
            $table->timestamp('checked_at');
            $table->string('captured_by')->nullable();
            $table->integer('response_time_ms')->nullable();
            $table->text('notes')->nullable();
            $table->text('error_message')->nullable();
            $table->string('status_code')->nullable();
            $table->string('probe_type')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('uptime_logs');
    }
};
