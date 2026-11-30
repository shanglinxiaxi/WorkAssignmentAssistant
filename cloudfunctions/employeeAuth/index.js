const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });
const db = cloud.database();
const employees = db.collection('employeeProfiles');
const adminOpenIds = (process.env.ADMIN_OPENIDS || '').split(',').map(s => s.trim()).filter(Boolean);
const { normalizeRegistration } = require('./validation');
const now = () => new Date().toISOString();
const safeText = (v, max) => String(v || '').trim().slice(0, max);
exports.main = async (event = {}) => {
  const { OPENID } = cloud.getWXContext();
  const action = event.action;
  if (!OPENID) return { ok: false, message: '无法获取微信身份，请重新登录。' };
  try {
    if (action === 'register') {
      const { name, employeeCode, department, valid } = normalizeRegistration(event);
      if (!valid) return { ok: false, message: '姓名和员工编号必填。' };
      const duplicate = await employees.where({ employeeCode }).get();
      if (duplicate.data.some(row => row.openid !== OPENID && row.status !== 'rejected')) return { ok: false, message: '该员工编号已被使用，请联系管理员。' };
      const own = await employees.where({ openid: OPENID }).get();
      const existing = own.data[0];
      const profile = { openid: OPENID, name, employeeCode, department, status: existing && existing.status === 'approved' ? 'approved' : 'pending', updatedAt: now() };
      if (existing) {
        if (existing.status === 'approved') profile.approvedAt = existing.approvedAt || null;
        await employees.doc(existing._id).update({ data: profile });
        return { ok: true, status: profile.status, message: '资料已更新' };
      }
      profile.createdAt = now();
      await employees.add({ data: profile });
      return { ok: true, status: 'pending', message: '注册申请已提交' };
    }
    if (action === 'myProfile') {
      const own = await employees.where({ openid: OPENID }).get();
      return { ok: true, profile: own.data[0] || null };
    }
    if (action === 'listPending') {
      if (!adminOpenIds.includes(OPENID)) return { ok: false, message: '无管理员权限。' };
      const result = await employees.where({ status: 'pending' }).limit(100).get();
      return { ok: true, employees: result.data };
    }
    if (action === 'review') {
      if (!adminOpenIds.includes(OPENID)) return { ok: false, message: '无管理员权限。' };
      const id = safeText(event.profileId, 80);
      const decision = event.decision;
      if (!id || !['approved', 'rejected'].includes(decision)) return { ok: false, message: '审核参数无效。' };
      const target = await employees.doc(id).get();
      if (!target.data || target.data.status !== 'pending') return { ok: false, message: '该申请不存在或已审核。' };
      await employees.doc(id).update({ data: { status: decision, reviewedAt: now(), reviewedBy: OPENID, ...(decision === 'approved' ? { approvedAt: now() } : {}) } });
      return { ok: true, status: decision };
    }
    return { ok: false, message: '未知操作。' };
  } catch (e) {
    return { ok: false, message: e.message || '云端处理失败' };
  }
};
