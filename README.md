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

## Fix8 统计报表
- 管理员可按日期区间、员工、记录类型筛选账本数据。
- 报表显示批准工作入账、账本净变动和记录数，并列出申报、参考及核定/入账值。
- 可导出筛选明细 CSV 与员工汇总 CSV。
- CSV 使用 UTF-8 BOM，适配常见 Excel 打开方式。

## Fix9 数据安全
- 完整 JSON 备份下载（包含人员、任务、完成记录、临时工作、账本及参考表等当前数据）。
- 导入前进行 JSON 与基本结构校验，并展示记录数量预览。
- 恢复前需用户确认；恢复前自动下载当前浏览器数据备份。
- 支持取消恢复，限制备份文件大小为 15 MB。
- 本版本仍是浏览器 localStorage 本地演示，不提供云端同步；备份文件应妥善保管。
