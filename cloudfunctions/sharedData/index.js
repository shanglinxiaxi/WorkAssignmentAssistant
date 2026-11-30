'use strict';
const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });
const db = cloud.database();
const profiles = db.collection('employeeProfiles');
const ADMIN_OPENIDS = (process.env.ADMIN_OPENIDS || '').split(',').map(x => x.trim()).filter(Boolean);
const ALLOWED_REST = ['normal', 'morning', 'afternoon', 'full'];
const now = () => new Date().toISOString();
const safeId = value => String(value || '').trim().slice(0, 100);
const safeText = (value, max = 500) => String(value || '').trim().slice(0, max);
const validPoints = value => Number.isFinite(Number(value)) && Number(value) >= 0 && Number(value) <= 10000;
async function getProfile(openid) {
  const result = await profiles.where({ openid }).limit(1).get();
  return result.data[0] || null;
}
async function audit(actor, action, detail) {
  await db.collection('workAudit').add({ data: { actorOpenid: actor, action, detail: safeText(detail, 500), at: now() } });
}
async function requireAdmin(openid) {
  return ADMIN_OPENIDS.includes(openid);
}
async function getByOpenIdAndTask(openid, taskId) {
  return db.collection('taskCompletions').where({ openid, taskId, status: 'pending_admin' }).limit(1).get();
}
exports.main = async (event = {}) => {
  const { OPENID } = cloud.getWXContext();
  if (!OPENID) return { ok: false, code: 'NO_IDENTITY', message: '未能识别微信用户。' };
  try {
    const isAdmin = await requireAdmin(OPENID);
    const action = event.action;
    // Admins are authenticated by server-side allowlist and must not be blocked
    // by the employee-registration approval flow. Employees require approved profiles.
    const profile = isAdmin ? (await getProfile(OPENID)) : await getProfile(OPENID);
    if (!isAdmin && (!profile || profile.status !== 'approved')) return { ok: false, code: 'NOT_APPROVED', message: '账号尚未通过管理员审核。' };
    if (!profile && !isAdmin) return { ok: false, code: 'NOT_APPROVED', message: '账号尚未通过管理员审核。' };
    const actorName = profile && profile.name ? profile.name : '管理员';

    if (action === 'bootstrap') {
      const [tasks, employees, plans] = await Promise.all([
        db.collection('workTasks').limit(200).get(),
        db.collection('employeeProfiles').where({ status: 'approved' }).limit(200).get(),
        db.collection('publishedPlans').orderBy('createdAt', 'desc').limit(20).get()
      ]);
      let pendingTemporaryWorks = [], pendingCompletions = [];
      if (isAdmin) {
        const [temps, completions] = await Promise.all([
          db.collection('temporaryWorks').where({ status: 'pending' }).limit(200).get(),
          db.collection('taskCompletions').where({ status: 'pending_admin' }).limit(200).get()
        ]);
        pendingTemporaryWorks = temps.data;
        pendingCompletions = completions.data;
      }
      return { ok: true, role: isAdmin ? 'admin' : 'employee', data: {
        tasks: tasks.data,
        employees: employees.data.map(p => ({ id: p._id, name: safeText(p.name, 80), department: safeText(p.department, 80), qualifications: Array.isArray(p.qualifications) ? p.qualifications.slice(0, 50) : [], active: p.active !== false, status: p.status })),
        pendingTemporaryWorks, pendingCompletions, plans: plans.data
      } };
    }


    if (action === 'submitRest') {
      const date = safeId(event.date), restType = event.restType;
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !ALLOWED_REST.includes(restType)) return { ok: false, code: 'BAD_INPUT', message: '日期或休息类型无效。' };
      const col = db.collection('attendance');
      const found = await col.where({ openid: OPENID, date }).limit(1).get();
      const record = { openid: OPENID, employeeName: actorName, date, restType, updatedAt: now(), status: 'submitted' };
      if (found.data[0]) await col.doc(found.data[0]._id).update({ data: record }); else await col.add({ data: record });
      await audit(OPENID, '提交出勤/休息', `${date} ${restType}`);
      return { ok: true };
    }

    if (action === 'submitTemporaryWork') {
      const name = safeText(event.name, 120), points = Number(event.points ?? 0);
      if (!name || !validPoints(points)) return { ok: false, code: 'BAD_INPUT', message: '临时工作内容或工作量无效。' };
      const result = await db.collection('temporaryWorks').add({ data: { openid: OPENID, employeeName: actorName, name, points, note: safeText(event.note), status: 'pending', createdAt: now() } });
      await audit(OPENID, '提交临时工作', name);
      return { ok: true, id: result._id };
    }

    if (action === 'submitCompletion') {
      const taskId = safeId(event.taskId), points = Number(event.points);
      if (!taskId || !validPoints(points)) return { ok: false, code: 'BAD_INPUT', message: '任务或工作量无效。' };
      const task = await db.collection('workTasks').doc(taskId).get();
      if (!task.data || task.data.active === false) return { ok: false, code: 'NOT_FOUND', message: '任务不存在或已停用。' };
      const existing = await getByOpenIdAndTask(OPENID, taskId);
      if (existing.data.length) return { ok: false, code: 'DUPLICATE', message: '该任务已有待审核提交，请勿重复提交。' };
      const record = { taskId, taskName: task.data.name, openid: OPENID, employeeName: actorName, points, note: safeText(event.note), status: 'pending_admin', submittedAt: now() };
      const result = await db.collection('taskCompletions').add({ data: record });
      await audit(OPENID, '提交任务完成', task.data.name);
      return { ok: true, id: result._id };
    }


    if (action === 'adminCreateTask') {
      if (!isAdmin) return { ok: false, code: 'FORBIDDEN', message: '仅管理员可创建任务。' };
      const name = safeText(event.name, 100), staffing = Number(event.staffing);
      if (!name || !Number.isInteger(staffing) || staffing < 1 || staffing > 100) return { ok: false, code: 'BAD_INPUT', message: '任务名称或人数无效。' };
      const record = { name, staffing, shift: ['all','morning','afternoon'].includes(event.shift) ? event.shift : 'all', strategy: String(event.strategy || 'workload_low').slice(0, 40), assignmentMode: ['auto','admin_confirm','designated'].includes(event.assignmentMode) ? event.assignmentMode : 'admin_confirm', requiredQualifications: Array.isArray(event.requiredQualifications) ? event.requiredQualifications.slice(0, 20) : [], active: true, createdAt: now(), createdBy: OPENID };
      const result = await db.collection('workTasks').add({ data: record });
      await audit(OPENID, '创建任务', name);
      return { ok: true, id: result._id };
    }

    if (action === 'adminReviewCompletion') {
      if (!isAdmin) return { ok: false, code: 'FORBIDDEN', message: '仅管理员可审核任务完成。' };
      const id = safeId(event.completionId), decision = event.decision;
      if (!id || !['approve','reject'].includes(decision)) return { ok: false, code: 'BAD_INPUT', message: '审核参数无效。' };
      const col = db.collection('taskCompletions'), snap = await col.doc(id).get(), item = snap.data;
      if (!item || item.status !== 'pending_admin') return { ok: false, code: 'NOT_PENDING', message: '该提交不存在或已审核。' };
      const points = event.points === undefined ? Number(item.points || 0) : Number(event.points);
      if (decision === 'approve' && !validPoints(points)) return { ok: false, code: 'BAD_INPUT', message: '确认工作量必须在0至10000之间。' };
      const reviewedAt = now();
      const reviewUpdate = await col.where({ _id: id, status: 'pending_admin' }).update({ data: { status: decision === 'approve' ? 'approved' : 'rejected', confirmedPoints: decision === 'approve' ? points : 0, reviewedAt, reviewedBy: OPENID, reviewNote: safeText(event.reviewNote, 300) } });
      if (!reviewUpdate.stats || reviewUpdate.stats.updated !== 1) return { ok: false, code: 'REVIEW_CONFLICT', message: '该记录已被其他管理员处理，请刷新列表。' };
      if (decision === 'approve') await db.collection('workloadLedger').doc(`completion_${id}`).set({ data: { completionId: id, taskId: item.taskId, taskName: item.taskName, employeeOpenids: [item.openid], employeeNames: [item.employeeName], points, source: 'task_completion', confirmedAt: reviewedAt, confirmedBy: OPENID } });
      await audit(OPENID, decision === 'approve' ? '审核通过任务完成' : '退回任务完成', `${item.taskName} / ${item.employeeName} / ${decision === 'approve' ? points : '退回'}`);
      return { ok: true };
    }

    if (action === 'adminReviewTemporaryWork') {
      if (!isAdmin) return { ok: false, code: 'FORBIDDEN', message: '仅管理员可审核临时工作。' };
      const id = safeId(event.temporaryWorkId), decision = event.decision;
      if (!id || !['approve','reject'].includes(decision)) return { ok: false, code: 'BAD_INPUT', message: '审核参数无效。' };
      const col = db.collection('temporaryWorks'), snap = await col.doc(id).get(), item = snap.data;
      if (!item || item.status !== 'pending') return { ok: false, code: 'NOT_PENDING', message: '该临时工作不存在或已审核。' };
      const points = event.points === undefined ? Number(item.points || 0) : Number(event.points);
      if (decision === 'approve' && !validPoints(points)) return { ok: false, code: 'BAD_INPUT', message: '确认工作量必须在0至10000之间。' };
      const reviewedAt = now();
      const reviewUpdate = await col.where({ _id: id, status: 'pending' }).update({ data: { status: decision === 'approve' ? 'approved' : 'rejected', confirmedPoints: decision === 'approve' ? points : 0, reviewedAt, reviewedBy: OPENID, reviewNote: safeText(event.reviewNote, 300) } });
      if (!reviewUpdate.stats || reviewUpdate.stats.updated !== 1) return { ok: false, code: 'REVIEW_CONFLICT', message: '该记录已被其他管理员处理，请刷新列表。' };
      if (decision === 'approve') await db.collection('workloadLedger').doc(`temporary_${id}`).set({ data: { temporaryWorkId: id, taskName: item.name, employeeOpenids: [item.openid], employeeNames: [item.employeeName], points, source: 'temporary_work', confirmedAt: reviewedAt, confirmedBy: OPENID } });
      await audit(OPENID, decision === 'approve' ? '审核通过临时工作' : '退回临时工作', `${item.name} / ${item.employeeName} / ${decision === 'approve' ? points : '退回'}`);
      return { ok: true };
    }

    if (action === 'adminPublishPlan') {
      if (!isAdmin) return { ok: false, code: 'FORBIDDEN', message: '仅管理员可发布计划。' };
      if (!event.plan || typeof event.plan !== 'object' || Array.isArray(event.plan)) return { ok: false, code: 'BAD_INPUT', message: '计划数据无效。' };
      const date = safeId(event.date);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return { ok: false, code: 'BAD_INPUT', message: '发布日期格式无效。' };
      const result = await db.collection('publishedPlans').add({ data: { plan: event.plan, date, createdAt: now(), createdBy: OPENID, status: 'published' } });
      await audit(OPENID, '发布排班', date);
      return { ok: true, id: result._id };
    }

    return { ok: false, code: 'UNKNOWN_ACTION', message: '不支持的操作。' };
  } catch (error) {
    console.error('sharedData operation failed:', event.action, error && error.message);
    return { ok: false, code: 'SERVER_ERROR', message: '云端处理失败，请检查集合、权限及云函数部署状态。' };
  }
};
