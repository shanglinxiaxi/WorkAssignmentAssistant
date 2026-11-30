'use strict';
// Shared single-source allocation rules for Mini Program and cloud deployment.
// Hard constraints are never relaxed. Allocation is a draft, not publication.
function getRest(person) {
  const value = person.restType || person.restTodayType || (person.restToday || person.todayRest ? 'full' : 'none');
  return ['none','morning','afternoon','full'].includes(value) ? value : 'none';
}
function canAttendShift(person, shift) {
  const rest = getRest(person);
  if (rest === 'full') return false;
  if (shift === 'all') return rest === 'none';
  if (shift === 'morning') return rest !== 'morning';
  if (shift === 'afternoon') return rest !== 'afternoon';
  return false; // unknown shift: fail closed
}
function hasQualifications(person, required) {
  if (!Array.isArray(required) || required.length === 0) return true;
  const quals = person.qualifications || [];
  return required.every(q => quals.includes(q));
}
function isRestricted(person, task) {
  const restrictions = person.restrictedTaskIds || person.restrictedTasks || [];
  return restrictions.includes(task.id) || restrictions.includes(task.name);
}
function isAvailable(person, task) {
  if (person.active === false || person.disabled === true) return false;
  if (person.attendanceAvailable === false || person.available === false) return false;
  if (isRestricted(person, task)) return false;
  const shift = task.shift || 'all';
  if (!canAttendShift(person, shift)) return false;
  return hasQualifications(person, task.requiredQualifications || task.qualifications);
}
function score(person, strategy) {
  const workload = Number(person.periodWorkload ?? person.workload ?? 0);
  const participation = Number(person.monthParticipation ?? person.participationCount ?? 0);
  const order = Number(person.attendanceOrder ?? person.order ?? 999999);
  switch (strategy) {
    case 'workload_high': return -workload;
    case 'participation_low': return participation;
    case 'attendance_forward': return order;
    case 'attendance_backward': return -order;
    case 'random': return Number(person.randomScore ?? Math.random());
    default: return workload; // workload_low
  }
}
function areIncompatible(taskId, priorId, pairs) {
  return (pairs || []).some(pair => pair.length >= 2 && ((pair[0] === taskId && pair[1] === priorId) || (pair[1] === taskId && pair[0] === priorId)));
}
function allocate(input) {
  const people = Array.isArray(input.people) ? input.people : [];
  const tasks = Array.isArray(input.tasks) ? input.tasks : [];
  const pairs = input.incompatibleTaskPairs || [];
  const assignedByPerson = new Map();
  const assignments = [], shortage = [];
  const ordered = tasks.slice().sort((a,b) => Number(b.priority || 0) - Number(a.priority || 0));
  for (const task of ordered) {
    const required = Math.max(0, parseInt(task.staffing ?? task.requiredCount ?? 1, 10) || 1);
    const mode = task.assignmentMode || task.mode || 'admin_confirm';
    const strategy = task.strategy || task.assignmentStrategy || 'workload_low';
    const designated = task.designatedPersonIds || task.assignedPersonIds || [];
    let candidates = people.filter(p => isAvailable(p, task)).filter(p => {
      const priorIds = assignedByPerson.get(p.id) || [];
      if (priorIds.length && task.allowMultipleTasks !== true) return false;
      for (const priorId of priorIds) {
        if (areIncompatible(task.id, priorId, pairs)) return false;
        const priorTask = tasks.find(x => x.id === priorId);
        if (priorTask && Array.isArray(priorTask.compatibleTaskIds) && !priorTask.compatibleTaskIds.includes(task.id)) return false;
        if (Array.isArray(task.compatibleTaskIds) && !task.compatibleTaskIds.includes(priorId)) return false;
      }
      return true;
    });
    if (mode === 'designated') candidates = candidates.filter(p => designated.includes(p.id));
    else candidates.sort((a,b) => score(a,strategy) - score(b,strategy));
    const chosen = candidates.slice(0, required);
    chosen.forEach(p => { const ids = assignedByPerson.get(p.id) || []; ids.push(task.id); assignedByPerson.set(p.id,ids); });
    const result = {taskId:task.id, taskName:task.name, shift:task.shift || 'all', required, assigned:chosen.map(p=>({id:p.id,name:p.name})), missing:Math.max(0,required-chosen.length), mode, strategy};
    if (result.missing) shortage.push({taskId:task.id,taskName:task.name,required,assigned:chosen.length,missing:result.missing,reason:'满足出勤时段、资格、限制及兼容性硬约束的人员不足，人数要求未自动降低。'});
    assignments.push(result);
  }
  return {ok:true, generatedAt:new Date().toISOString(), assignments, shortage, warnings:['候选安排仅供管理员审核，不等于正式发布。']};
}
module.exports = {allocate, getRest, canAttendShift, hasQualifications, isAvailable};
