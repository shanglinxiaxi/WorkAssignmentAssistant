const assert = require('node:assert/strict');
// Safety classification used by the web MVP allocation flow.
function allocationStatus(task,actual){
  const target=Number(task.count)||0, minimum=Number(task.min)||0;
  const missing=Math.max(0,target-actual);
  if(!missing)return {missing:0,hardBlocked:false,shortage:null,deferred:null,fullCoverage:true};
  if(task.optional)return {missing,hardBlocked:false,shortage:null,deferred:{task:task.name,reason:`缺少${missing}人，建议延期`,need:target,actual:0},fullCoverage:false};
  const shortage={task:task.name,need:target,actual,min:minimum,option:actual>=minimum?`缩减至${actual}人（最低${minimum}人）`:`人员不足，无法满足最低${minimum}人`};
  return {missing,hardBlocked:actual<minimum,shortage,deferred:null,fullCoverage:false};
}
const base={name:'工作A',count:2,min:1,optional:false};
assert.equal(allocationStatus(base,2).fullCoverage,true,'full staffing must be green');
assert.equal(allocationStatus(base,1).hardBlocked,false,'above minimum allows alternative, not full coverage');
assert.equal(allocationStatus(base,1).shortage.actual,1,'shortage must show actual staff');
assert.equal(allocationStatus({...base,min:2},1).hardBlocked,true,'below minimum must block');
assert.equal(allocationStatus({...base,optional:true},1).deferred.need,2,'optional work must be deferred, not green');
assert.equal(allocationStatus({...base,optional:true},1).fullCoverage,false,'deferment is not full coverage');
console.log('plan safety tests passed');
