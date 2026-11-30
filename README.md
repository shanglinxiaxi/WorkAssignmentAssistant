# 工作协同助手 Web MVP · Fix5

## New in Fix5
Temporary-work declaration and approval:
- Employees select their name and describe temporary work.
- Submitted entries are pending, default points 0.
- Admin may edit the point value before approval.
- Approval adds the approved value to workload exactly once.
- Rejected/pending records do not count.

## Run
Open `index.html` in a browser. No server is required for this local demonstration.\n
## Limitations
- `localStorage` only; separate devices/browsers do not share data.
- No real login/role security. Admin and employee views are presentation-level only.
- Not ready for production deployment until cloud backend, authentication, permission checks, backup, and multi-device integration are implemented and tested.
