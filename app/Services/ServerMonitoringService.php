<?php

namespace App\Services;

use App\Models\Server;
use Illuminate\Support\Facades\Http;

class ServerMonitoringService
{
    public function checkServer(Server $server): array
    {
        $startedAt = microtime(true);
        $probeType = $server->check_type ?? 'tcp';
        $result = null;

        for ($attempt = 1; $attempt <= 2; $attempt++) {
            try {
                $result = match ($probeType) {
                    'http' => $this->checkHttp($server),
                    'ping' => $this->checkPing($server),
                    default => $this->checkTcp($server),
                };
            } catch (\Throwable $e) {
                $result = [
                    'ok' => false,
                    'message' => 'Probe failed unexpectedly.',
                    'error_message' => $e->getMessage(),
                    'status_code' => null,
                ];
            }

            if ($result['ok'] || $attempt === 2) {
                break;
            }

            usleep(250000);
        }

        $elapsedMs = (int) round((microtime(true) - $startedAt) * 1000);

        return [
            'status' => $result['ok'] ? 'up' : 'down',
            'response_time_ms' => $result['ok'] ? $elapsedMs : null,
            'notes' => $result['message'],
            'error_message' => $result['ok'] ? null : $result['error_message'],
            'status_code' => $result['status_code'] ?? null,
            'probe_type' => $probeType,
            'checked_at' => now(),
        ];
    }

    protected function checkHttp(Server $server): array
    {
        $url = $server->check_url ?: ($server->ip_address ? 'http://' . $server->ip_address : null);
        if (blank($url)) {
            return [
                'ok' => false,
                'message' => 'No HTTP endpoint configured.',
                'error_message' => 'No HTTP endpoint configured.',
                'status_code' => null,
            ];
        }

        $timeout = max(1, (int) ($server->timeout_seconds ?: 5));
        $expectedStatusCode = $server->expected_status_code;

        try {
            $response = Http::timeout($timeout)->get($url);
            $ok = $response->successful();
            $statusCode = $response->status();

            if ($expectedStatusCode !== null && $statusCode !== (int) $expectedStatusCode) {
                $ok = false;
            }

            return [
                'ok' => $ok,
                'message' => $ok ? 'HTTP check succeeded.' : 'HTTP check returned an unexpected response.',
                'error_message' => $ok ? null : 'HTTP status ' . $statusCode,
                'status_code' => $statusCode,
            ];
        } catch (\Throwable $e) {
            return [
                'ok' => false,
                'message' => 'HTTP check failed.',
                'error_message' => $e->getMessage(),
                'status_code' => null,
            ];
        }
    }

    protected function checkTcp(Server $server): array
    {
        $host = $server->ip_address;
        $port = (int) ($server->port ?: 80);
        $timeout = max(1, (int) ($server->timeout_seconds ?: 5));

        if (blank($host)) {
            return [
                'ok' => false,
                'message' => 'No host configured for TCP check.',
                'error_message' => 'No host configured for TCP check.',
                'status_code' => null,
            ];
        }

        $connection = @fsockopen($host, $port, $errno, $errstr, $timeout);
        if ($connection === false) {
            return [
                'ok' => false,
                'message' => 'TCP connection failed.',
                'error_message' => $errstr ?: 'Unable to connect.',
                'status_code' => null,
            ];
        }

        fclose($connection);

        return [
            'ok' => true,
            'message' => 'TCP connection succeeded.',
            'error_message' => null,
            'status_code' => null,
        ];
    }

    protected function checkPing(Server $server): array
    {
        $host = $server->ip_address;
        $timeout = max(1, (int) ($server->timeout_seconds ?: 5));

        if (blank($host)) {
            return [
                'ok' => false,
                'message' => 'No host configured for ping check.',
                'error_message' => 'No host configured for ping check.',
                'status_code' => null,
            ];
        }

        $command = strtoupper(substr(PHP_OS, 0, 3)) === 'WIN'
            ? sprintf('ping -n 1 -w %d %s', $timeout * 1000, escapeshellarg($host))
            : sprintf('ping -c 1 -W %d %s', $timeout, escapeshellarg($host));

        $output = [];
        $exitCode = 0;
        exec($command, $output, $exitCode);

        if ($exitCode !== 0) {
            return [
                'ok' => false,
                'message' => 'Ping check failed.',
                'error_message' => implode(' ', $output),
                'status_code' => null,
            ];
        }

        return [
            'ok' => true,
            'message' => 'Ping check succeeded.',
            'error_message' => null,
            'status_code' => null,
        ];
    }
}
