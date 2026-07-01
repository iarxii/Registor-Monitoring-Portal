# Uptime Automation Implementation Plan

Date: 2026-07-01
Objective: Replace the current simulation-based uptime flow with a real, scheduled, auditable monitoring system that records server health checks automatically.

## 1. Goals
- Replace random/mock uptime records with real probe results.
- Run automated server checks on a defined schedule.
- Persist meaningful uptime data for reporting and incident review.
- Add basic resilience, observability, and testing.

## 2. Scope of Work
This plan covers:
- real server probing
- automated execution scheduling
- data model alignment
- error handling and logging
- alerting/incident creation foundation
- test coverage and deployment readiness

## 3. Implementation Phases

### Phase 1 — Define the monitoring contract
Deliverables:
- Decide the check type per server: HTTP, TCP, or ping.
- Define monitoring configuration fields on the server record or a dedicated config model.
- Establish default values for interval, timeout, retries, and expected status.

Recommended fields:
- `check_type` (`http`, `tcp`, `ping`)
- `check_url` or `host`
- `port`
- `timeout_seconds`
- `expected_status_code` (for HTTP)
- `check_interval_minutes`
- `is_active`

Acceptance criteria:
- Each active server has enough configuration to perform a real check.
- The system can run a probe without hard-coded assumptions.

### Phase 2 — Replace simulation with real probe logic
Deliverables:
- Create a dedicated service such as `MonitoringProbeService`.
- Implement a probe method for each supported check type.
- Replace the current `monitoring:simulate` logic with a real `monitoring:check` command.

Implementation approach:
- Use Laravel HTTP client for HTTP checks.
- Use `fsockopen` or similar low-level socket logic for TCP checks.
- Use system ping where appropriate for network reachability checks.

Acceptance criteria:
- A real probe is executed against each active server.
- The result is stored as an actual uptime log entry.
- The command no longer depends on random values.

### Phase 3 — Align the data model with real monitoring data
Deliverables:
- Update the uptime log schema to support real probe details.
- Ensure the model allows the fields that the command writes.

Suggested columns:
- `response_time_ms`
- `notes`
- `error_message`
- `status_code`
- `probe_type`
- `checked_at`
- `captured_by`

Acceptance criteria:
- Every recorded check stores the outcome and supporting metadata.
- The application can report on both uptime and failure reasons.

### Phase 4 — Automate execution through the scheduler
Deliverables:
- Register the monitoring command in Laravel’s scheduler.
- Configure a sensible interval such as every 5 minutes.
- Ensure the scheduler is enabled in the environment.

Implementation approach:
- Add a scheduled task in [routes/console.php](routes/console.php).
- Use a configurable interval from environment or config.
- Keep the command idempotent so it can safely run repeatedly.

Acceptance criteria:
- The system executes monitoring checks automatically without manual intervention.
- There is a documented cron entry or scheduler runner for production.

### Phase 5 — Add reliability and observability
Deliverables:
- Add retry and timeout handling for transient failures.
- Log probe failures and important events.
- Record a structured reason for each down event.

Recommended behavior:
- Retry once or twice on temporary connection failures.
- Mark a server as down only after a defined threshold if needed.
- Store detailed error messages instead of generic notes.

Acceptance criteria:
- Temporary network hiccups do not create misleading false positives.
- Operators can see which server failed and why.

### Phase 6 — Introduce alerting and incident handling
Deliverables:
- Create incidents automatically when a server remains down for a threshold period.
- Send notifications via email or existing notification channels.

Recommended first version:
- Trigger an incident only after two consecutive failed checks.
- Send a notification to the configured admin channel.

Acceptance criteria:
- A failed server generates a visible operational incident.
- The alerting flow is tested and documented.

### Phase 7 — Add tests and harden the rollout
Deliverables:
- Add unit and feature tests for probe success, failure, and persistence.
- Add tests for scheduled command execution.
- Validate behavior in a local environment before production rollout.

Suggested tests:
- HTTP check returns success and stores a record.
- HTTP check returns a 500 response and marks the check as down.
- TCP check fails and persists the error detail.
- The scheduler runs the monitoring command.

Acceptance criteria:
- The monitoring flow is covered by automated tests.
- The system can be deployed with confidence.

## 4. Recommended File-Level Changes
- [app/Console/Commands/SimulateMonitoringLogs.php](app/Console/Commands/SimulateMonitoringLogs.php)
  - Replace simulation logic with a real probe command.
- [app/Models/UptimeLog.php](app/Models/UptimeLog.php)
  - Expand fillable fields and cast handling for real probe data.
- [database/migrations/2026_06_23_090438_create_uptime_logs_table.php](database/migrations/2026_06_23_090438_create_uptime_logs_table.php)
  - Add columns for response time, error details, and probe type.
- [routes/console.php](routes/console.php)
  - Register the recurring monitoring command.
- [app/Models/Server.php](app/Models/Server.php)
  - Add monitoring configuration attributes if needed.

## 5. Implementation Order
1. Add monitoring configuration and probe service foundation.
2. Replace the simulation command with real checks.
3. Align the schema and model.
4. Add scheduler registration.
5. Add retries, logging, and incidents.
6. Add tests and deployment validation.

## 6. Definition of Done
The automation is considered complete when:
- active servers are checked automatically on a schedule
- uptime results are stored as real records
- failures are visible and explainable
- the system can be run without manual intervention
- tests cover the core monitoring behavior
