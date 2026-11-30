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
