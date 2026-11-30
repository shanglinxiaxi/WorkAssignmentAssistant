# 更新记录

## Fix3
- 人员管理改为停用/恢复，保留历史数据
- 停用人员从排工候选池排除
- 新增重复姓名校验
- 保留当前手机端布局与既有排工功能

## Fix4 — completion review gate
- Employee completion actions now create pending review records instead of directly adding workload.
- Admin review card supports approve/reject; approval adds points exactly once.
- Rejection reopens the assigned task for resubmission.
- Legacy completion records without review status are migrated as approved to preserve existing counted workload.
