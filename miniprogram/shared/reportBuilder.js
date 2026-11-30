function inPeriod(dateValue, start, end) {
  if (!dateValue) return false;
  const d = String(dateValue).slice(0, 10);
  return d >= start && d <= end;
}
function buildReport(data, start, end) {
  const tasks = (data.tasks || []).filter(t => inPeriod(t.adminConfirmedAt || t.completedAt || t.createdAt, start, end));
  const approvedTemps = (data.temporaryWorks || []).filter(t => inPeriod(t.approvedAt || t.submittedAt, start, end));
  const pendingTemps = (data.temporaryWorks || []).filter(t => inPeriod(t.submittedAt, start, end) && t.status === '待管理员审核');
  const people = data.employees || [];
  const personMap = new Map();
  people.forEach(p => personMap.set(p.id || p.name, {name:p.name || p.id, taskCount:0, taskPoints:0, tempPoints:0, attendance:0}));
  tasks.filter(t => t.status === '已完成').forEach(t => {
    (t.partners || []).forEach(p => {
      const key = typeof p === 'object' ? (p.id || p.name) : p;
      const name = typeof p === 'object' ? (p.name || key) : p;
      if (!personMap.has(key)) personMap.set(key, {name,taskCount:0,taskPoints:0,tempPoints:0,attendance:0});
      const row=personMap.get(key); row.taskCount += 1; const taskPoints=Number(t.confirmedWorkPoints || t.actualWorkPoints || 0); row.taskPoints += taskPoints / Math.max(1,(t.partners||[]).length);
    });
  });
  approvedTemps.forEach(t => {
    const key=t.employeeId || t.employeeName;
    if (!key) return;
    if (!personMap.has(key)) personMap.set(key,{name:t.employeeName || key,taskCount:0,taskPoints:0,tempPoints:0,attendance:0});
    personMap.get(key).tempPoints += Number(t.points || 0);
  });
  const employeeStats=Array.from(personMap.values()).map(p=>({...p,totalPoints:p.taskPoints+p.tempPoints})).sort((a,b)=>b.totalPoints-a.totalPoints);
  const taskCounts={}; tasks.forEach(t=>{taskCounts[t.name]=(taskCounts[t.name]||0)+1;});
  const audit=(data.auditLog||[]).filter(a=>inPeriod(a.at,start,end));
  return {start,end,tasks,approvedTemps,pendingTemps,employeeStats,taskCounts,audit,
    totals:{taskTotal:tasks.length,completed:tasks.filter(t=>t.status==='已完成').length,pending:tasks.filter(t=>t.status==='待管理员确认').length,unfinished:tasks.filter(t=>t.status==='待完成').length,tempTotal:approvedTemps.length+pendingTemps.length,approvedTempCount:approvedTemps.length,pendingTempCount:pendingTemps.length,totalPoints:tasks.filter(t=>t.status==='已完成').reduce((s,t)=>s+Number(t.confirmedWorkPoints||t.actualWorkPoints||0),0)+approvedTemps.reduce((s,t)=>s+Number(t.points||0),0)}};
}
function csvEscape(value){const s=String(value==null?'':value);return '"'+s.replace(/"/g,'""')+'"';}
function toCSV(report){const lines=[];lines.push(['工作协同周期报告',report.start+' 至 '+report.end].map(csvEscape).join(','));lines.push('周期概览');lines.push(['任务记录数','已完成','待审核','未完成','临时工作总数','已批准临时工作','待审核临时工作','确认总工作量'].map(csvEscape).join(','));lines.push([report.totals.taskTotal,report.totals.completed,report.totals.pending,report.totals.unfinished,report.totals.tempTotal,report.totals.approvedTempCount,report.totals.pendingTempCount,report.totals.totalPoints].map(csvEscape).join(','));lines.push('人员工作统计');lines.push(['人员','任务参与次数','任务工作量','临时工作量','总工作量'].map(csvEscape).join(','));report.employeeStats.forEach(p=>lines.push([p.name,p.taskCount,p.taskPoints,p.tempPoints,p.totalPoints].map(csvEscape).join(',')));lines.push('任务统计');lines.push(['任务名称','周期记录次数'].map(csvEscape).join(','));Object.keys(report.taskCounts).forEach(name=>lines.push([name,report.taskCounts[name]].map(csvEscape).join(',')));lines.push('临时工作明细');lines.push(['内容','员工','工作量','审核状态','备注','提交时间','批准时间'].map(csvEscape).join(','));(report.approvedTemps.concat(report.pendingTemps)).forEach(t=>lines.push([t.name,t.employeeName||'',t.points||0,t.status,t.note||'',t.submittedAt||'',t.approvedAt||''].map(csvEscape).join(',')));lines.push('管理操作记录');lines.push(['时间','操作','详情'].map(csvEscape).join(','));report.audit.forEach(a=>lines.push([a.at,a.action,a.detail].map(csvEscape).join(',')));return '\ufeff'+lines.join('\r\n');}
module.exports={buildReport,toCSV};
