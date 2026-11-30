const assert = require('assert');
const engine = require('../miniprogram/shared/planEngine');
const people = [
 {id:'p1',name:'甲',active:true,attendanceAvailable:true,qualifications:['叉车'],workload:2,monthParticipation:1,attendanceOrder:1,restType:'none'},
 {id:'p2',name:'乙',active:true,attendanceAvailable:true,qualifications:[],workload:1,monthParticipation:0,attendanceOrder:2,restType:'morning'},
 {id:'p3',name:'丙',active:true,attendanceAvailable:true,qualifications:['叉车'],workload:0,monthParticipation:0,attendanceOrder:3,restType:'full'},
 {id:'p4',name:'丁',active:true,attendanceAvailable:true,qualifications:[],workload:5,monthParticipation:2,attendanceOrder:4,restType:'afternoon'}
];
const tasks=[
 {id:'sample',name:'抽样',staffing:1,priority:0,strategy:'workload_low',requiredQualifications:[],assignmentMode:'auto',shift:'morning'},
 {id:'fork',name:'叉车作业',staffing:1,priority:2,strategy:'workload_low',requiredQualifications:['叉车'],assignmentMode:'auto',shift:'all'}
];
const out=engine.allocate({people,tasks});
assert.equal(out.ok,true);
assert.equal(out.assignments.length,2);
assert.equal(out.assignments.find(x=>x.taskId==='fork').assigned[0].id,'p1');
// Morning-rest employee cannot be assigned to morning; afternoon-rest employee can.
const morning=engine.allocate({people,tasks:[{id:'m',name:'上午任务',staffing:1,shift:'morning'}]});
assert.notEqual(morning.assignments[0].assigned[0].id,'p2');
// Afternoon-rest employee is filtered from afternoon.
const afternoon=engine.allocate({people,tasks:[{id:'a',name:'下午任务',staffing:3,shift:'afternoon'}]});
assert(!afternoon.assignments[0].assigned.some(p=>p.id==='p4'));
// Full-rest employee excluded from every shift.
const full=engine.allocate({people,tasks:[{id:'x',name:'全天任务',staffing:4,shift:'all'}]});
assert(!full.assignments[0].assigned.some(p=>p.id==='p3'));
// Qualifications remain hard constraint and shortage is explicit.
const shortage=engine.allocate({people:[people[2]],tasks:[{id:'x',name:'资格任务',staffing:2,requiredQualifications:['叉车'],shift:'all'}]});
assert.equal(shortage.assignments[0].required,2);assert.equal(shortage.assignments[0].missing,2);assert.equal(shortage.shortage.length,1);
// designated mode only selects specified IDs.
const designated=engine.allocate({people,tasks:[{id:'d',name:'指定',staffing:1,assignmentMode:'designated',designatedPersonIds:['p4'],shift:'morning'}]});
assert.equal(designated.assignments[0].assigned[0].id,'p4');
console.log('Unified allocation tests passed.');
