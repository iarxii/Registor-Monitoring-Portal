<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Server;

class ServerSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Server::create([
            'name' => 'Web App Prod',
            'ip_address' => '10.0.1.5',
            'environment' => 'production',
            'location' => 'Data Center A',
            'cpu_class' => '8 Core',
            'memory_category' => '32GB',
            'storage_category' => '1TB SSD',
            'is_active' => true,
        ]);

        Server::create([
            'name' => 'Database Prod',
            'ip_address' => '10.0.1.10',
            'environment' => 'production',
            'location' => 'Data Center A',
            'cpu_class' => '16 Core',
            'memory_category' => '64GB',
            'storage_category' => '2TB NVMe',
            'is_active' => true,
        ]);

        Server::create([
            'name' => 'API Sandbox',
            'ip_address' => '10.0.2.15',
            'environment' => 'sandbox',
            'location' => 'AWS',
            'cpu_class' => '4 Core',
            'memory_category' => '16GB',
            'storage_category' => '250GB SSD',
            'is_active' => true,
        ]);
    }
}
