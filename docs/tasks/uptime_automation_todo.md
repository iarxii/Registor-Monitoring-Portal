# Uptime Automation TODO

## Phase 1 - Monitoring contract
- [x] Review existing server and uptime data models
- [x] Add monitoring configuration fields to the server model and migration if needed
- [x] Define default probe settings for active servers

## Phase 2 - Real probe implementation
- [x] Create a probe service for HTTP/TCP/ping checks
- [x] Replace the simulation command with a real monitoring command
- [x] Ensure uptime logs capture real probe results
- [x] Verify the new command runs successfully

## Phase 3 - Data model alignment
- [x] Extend the uptime log table to store probe metadata
- [x] Allow the model to persist probe results and errors

## Phase 4 - Scheduling and automation
- [x] Register the monitoring command in the Laravel scheduler
- [x] Configure the check to run automatically on a recurring interval
