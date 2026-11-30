# Cloud function plan (not deployed)
Planned functions, pending Cloud Base environment and security rules:
- `getMyAssignments`: resolve caller identity server-side; return only caller's assignments and review status.
- `submitCompletion`: validate authenticated caller, assignment, payload and status; store declared/reference snapshot; no ledger entry.
- `approveCompletion`: admin-only; validate role server-side; store approved amount and create a single ledger entry transactionally.
- `getReport`: admin-only; server-filtered report queries.

Never trust client-provided employee IDs or role claims. Authorization must be checked in cloud functions using platform identity and an admin-role collection. Use transaction/idempotency keys to prevent duplicate approvals/ledger entries.
