# 实装部署步骤（当前状态诚实说明）

## 当前可用范围
- 微信小程序原生页面框架、员工注册入口、注册审核云函数基础、任务本机演示、临时工作审核本机演示、周期报告CSV、本机出勤状态。
- 出勤状态支持正常出勤、上午休息、下午休息、全天休息，分别保存今天/明天。
- 排班核心和员工注册云函数均有基础测试。

## 尚不能直接作为全员正式生产使用
- 任务、人员、出勤、工作量、临时工作和报告数据目前主要存本机 Storage；没有全员云同步。
- 注册云函数部署和管理员OpenID配置未完成。
- 管理端部分权限仍为演示入口，不能以按钮隐藏作为安全措施。
- 尚未在微信开发者工具编译/真机验收。

## 部署前准备
1. 使用真实小程序AppID替换 `project.config.json` 中的占位AppID。
2. 在微信公众平台开通云开发，创建云环境。
3. 编辑 `miniprogram/config.js`：填入云环境ID，并将 `CLOUD_ENABLED` 改为 `true`。
4. 云数据库创建 `employeeProfiles` 集合，数据库客户端权限设置为拒绝直接读写，由云函数处理。
5. 上传并部署 `cloudfunctions/employeeAuth`，云端安装依赖。
6. 在 `employeeAuth` 云函数配置 `ADMIN_OPENIDS`，填写可信管理员OpenID（逗号分隔）。不要在小程序端写入管理员身份或密钥。
7. 将 `cloudfunctions/planAllocate` 部署为云函数并安装依赖。同步统一规则时执行 `scripts/package-cloud.sh`。
8. 微信开发者工具编译并检查所有页面。当前未完成真机验证。
9. 注册测试：员工A申请；管理员B审核；员工A重新进入“我的”确认状态；使用第二个员工账号测试重复工号拦截。
10. 发布体验版给小范围员工验证。**在云数据模块、权限、计划发布与通知、数据备份完成前，不要正式全员启用。**

## 本轮测试命令
在项目根目录运行：
```bash
node tests/employeeRegistration.test.js
node tests/planAllocate.test.js
node tests/reportBuilder.test.js
```

## 当前云数据计划（下一实装阶段）
统一云端数据服务与权限校验：employees/profiles、tasks/taskTemplates、attendance、plans/planVersions、workRecords/workloadLedger、temporaryWorks、auditLogs、settings。客户端不直接写入正式工作量；确认工作量的审核必须在服务端校验管理员身份并记录审计。

## Shared-data cloud function (added)

Deploy `cloudfunctions/sharedData` as a cloud function named `sharedData` using the current cloud environment. Set the cloud function environment variable `ADMIN_OPENIDS` to a comma-separated list of administrator WeChat OpenIDs (do not put these in client code).

Create these Cloud Database collections before testing: `employeeProfiles`, `workTasks`, `attendance`, `temporaryWorks`, `taskCompletions`, `publishedPlans`, and `workAudit`. Configure collection permissions so clients cannot read/write these collections directly; all access should go through cloud functions. This function requires approved employee profiles and checks administrator OpenIDs for admin actions.


### Actions supported by sharedData
- `bootstrap`: fetch approved roster, tasks, recent published plans; admins also get pending temporary-work records.
- `submitRest`: submit per-date rest/attendance status (`normal`, `morning`, `afternoon`, `full`).
- `submitTemporaryWork`: submit temporary work for admin review.
- `submitCompletion`: submit task completion and declared work points for admin review.
- `adminCreateTask`: create a task (admin only).
- `adminPublishPlan`: save a published plan (admin only).

**Integration status:** the cloud API is implemented but the mini-program pages are not yet migrated to call `sharedData`; existing screens may still use local `wx` storage. Do not consider multi-device sync active until UI integration and WeChat-side deployment tests are complete.


### sharedData 云函数操作补充
- `adminReviewCompletion`：管理员审核员工任务完成提交；通过后写入 `workloadLedger`。
- `adminReviewTemporaryWork`：管理员审核临时工作；通过后写入 `workloadLedger`。
- `bootstrap`：员工获取任务、人员与已发布计划；管理员额外获取待审核任务完成及临时工作。
- 云端审核操作必须由 `ADMIN_OPENIDS` 中的管理员执行。
