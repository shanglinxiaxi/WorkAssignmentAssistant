# Proposed cloud data model (WeChat Cloud Database)
Collections (all records include `createdAt`, `updatedAt`, and schema version where appropriate):
- `users`: platform openid (server-only field), display name, role (`employee`/`admin`), active status.
- `cycles`: date range, status, creator, published timestamp.
- `tasks`: cycle ID, task label, target count, reference workload, rule metadata.
- `assignments`: cycle/task/user IDs, status, completion references.
- `completion_submissions`: assignment ID, employee ID (server-resolved), declared workload, reference snapshot, notes, status, submitted timestamp.
- `temporary_work_submissions`: employee ID (server-resolved), work description, declared workload, optional catalog reference snapshot, review status.
- `work_catalog`: label, optional reference workload, note, active flag.
- `workload_ledger`: employee ID, entry type, signed approved amount, source submission ID, description; unique source+type/idempotency constraint.
- `audit_logs`: actor user ID (server-resolved), action, category, target ID, details, timestamp.

Permissions: client-side direct writes to ledger, audit logs, roles, and approval status should be denied. Cloud functions enforce role and validation. Schema is a proposal and not yet deployed.
