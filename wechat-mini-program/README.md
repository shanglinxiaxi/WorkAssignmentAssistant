# WeChat Mini Program scaffold

This is a starter native WeChat Mini Program project, prepared alongside WorkAssignmentAssistant Web Fix10.

## Current state
- Native page shell and navigation are present.
- Cloud Base is **not initialized**; no environment ID, AppID, credentials, database, or functions are configured.
- Page is a status/demo shell only. It is not a multi-user service yet.

## Next integration steps
1. Open this folder in WeChat DevTools and create/select a mini-program project using the folder.
2. Configure the owner's Mini Program AppID (do not share it in chat) and Cloud Base environment ID in the developer tool.
3. Create collections and indexes per `DATA_MODEL.md`.
4. Deploy cloud functions and configure security rules; deny client writes to approval, ledger, and audit collections.
5. Implement identity-bound `getMyAssignments`, `submitCompletion`, admin approval and report functions.
6. Replace demo status with API calls, then test employee/admin roles, duplicate submission, and rollback scenarios.

## Security baseline
Role and employee identity must be derived on the server from platform authentication, not trusted client fields. Approval plus ledger creation must be transactional and idempotent. The web local-storage demo must not be used as a shared source of truth.
