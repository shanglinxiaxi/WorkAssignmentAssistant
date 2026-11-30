const assert=require('assert');
const builder=require('../miniprogram/shared/reportBuilder');
const data={employees:[{id:'e1',name:'甲'},{id:'e2',name:'乙'}],tasks:[{id:'t1',name:'抽样',status:'已完成',partners:['e1','e2'],confirmedWorkPoints:2,adminConfirmedAt:'2026-11-05T10:00:00Z'},{id:'t2',name:'磨样',status:'待管理员确认',partners:['e1'],actualWorkPoints:1,createdAt:'2026-11-06T10:00:00Z'}],temporaryWorks:[{id:'w1',name:'临时工作',employeeId:'e1',employeeName:'甲',points:0.5,status:'已批准',approvedAt:'2026-11-07T10:00:00Z'}],auditLog:[{at:'2026-11-07T10:00:00Z',action:'批准临时工作',detail:'记录'}]};
const r=builder.buildReport(data,'2026-11-01','2026-11-30');
assert.equal(r.totals.taskTotal,2);assert.equal(r.totals.completed,1);assert.equal(r.totals.pending,1);assert.equal(r.totals.totalPoints,2.5);assert.equal(r.employeeStats.find(x=>x.name==='甲').taskPoints,1);
const csv=builder.toCSV(r);assert(csv.startsWith('\ufeff'));assert(csv.includes('抽样'));assert(csv.includes('临时工作'));console.log('reportBuilder tests passed');
