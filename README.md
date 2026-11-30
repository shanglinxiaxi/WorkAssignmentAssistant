# WorkAssignmentAssistant Web MVP — Fix7

A local-browser demo build. This release adds an optional work-content reference catalog for temporary-work submissions.

## Workload policy
- No universal fixed workload points are imposed by the system.
- Employees report actual work content and workload value.
- Reference catalog values are optional, advisory only, and editable by the employee at submission.
- Admin review determines the approved workload amount.
- Submission records retain declared value and reference snapshot; only approved amounts are added to the local ledger.

## Run
Open `index.html` in a modern browser. Data remains in that browser's local storage. This is **not** a cloud-connected multi-user deployment.
- Formal assigned-task completion also prompts employees for their actual workload. Admin review can edit the approved amount before ledger entry.
