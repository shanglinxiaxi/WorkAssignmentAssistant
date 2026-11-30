# Fix7

- Added editable work-content reference catalog (name, optional reference workload, notes).
- Employee temporary-work submission can optionally select a catalog item.
- Selecting a catalog item may prefill content and reference workload; employees can edit their declared workload.
- Reference workload is advisory, not a mandatory price/value rule.
- Submitted records preserve the employee-declared value and a snapshot of the reference item/value.
- Admin review displays declared value and reference context; approved value remains the ledgered value.
- Catalog items can be added, edited, and deleted. Historical submissions retain their reference snapshot.
- Formal assigned-task completion now asks employees to declare actual workload (task value is only a prefill/reference).
- Admin review allows entering the approved workload value before approval; ledger records approved value plus declaration/reference context.

## Fix8
- 新增统计报表：日期范围、员工、记录类型筛选。
- 新增员工汇总表：批准工作量、账本净变动、记录数。
- 明细中分开展示申报值、参考值与核定/入账值。
- 支持导出筛选明细 CSV 和员工汇总 CSV（UTF-8 BOM，便于 Excel 识别）。
- 新产生的工作完成、临时工作和账本记录附加 ISO 时间戳，报表日期筛选优先使用该时间。

## Fix9
- 新增完整 JSON 数据备份导出。
- 新增备份文件导入预览、结构验证、恢复确认及取消恢复。
- 恢复前自动导出当前数据作为安全副本。
- 备份导入限制 15 MB，提示备份文件包含个人工作数据。

## Fix10
- 新增操作审计记录面板及CSV导出。
- 记录批准/驳回、账本调整、参考表增删改、人员状态变更、发布排工、备份导出及恢复等操作。
- 审计记录随备份迁移，保留最近3000条，页面展示最近250条。
- 明确当前本地MVP无法验证操作者身份。

## Fix10
- 新增操作审计面板及CSV导出。
- 记录正式/临时工作批准与驳回、账本调整、参考表增删改、人员状态变更、排工发布、备份导出与恢复。
- 审计随备份保存，最多3000条，界面展示最近250条。
- 明确本地MVP无法验证实际操作者身份。

## Fix11
- Added native WeChat Mini Program scaffold in `wechat-mini-program/`.
- Added cloud data model proposal and security baseline.
- Documented planned Cloud Base functions and integration steps.
- No cloud credentials or live backend added; existing Web MVP behavior remains unchanged.
