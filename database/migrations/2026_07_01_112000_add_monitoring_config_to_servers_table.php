<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('servers', function (Blueprint $table) {
            $table->string('check_type')->default('tcp')->after('is_active');
            $table->string('check_url')->nullable()->after('check_type');
            $table->integer('port')->nullable()->after('check_url');
            $table->integer('timeout_seconds')->default(5)->after('port');
            $table->integer('expected_status_code')->nullable()->after('timeout_seconds');
        });
    }

    public function down(): void
    {
        Schema::table('servers', function (Blueprint $table) {
            $table->dropColumn(['check_type', 'check_url', 'port', 'timeout_seconds', 'expected_status_code']);
        });
    }
};
