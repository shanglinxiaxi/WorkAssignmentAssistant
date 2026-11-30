const assert=require('assert');
function addAudit(arr,action,category,target,details){arr.unshift({time:new Date().toISOString(),action,category,target:String(target||''),details:String(details||'')});if(arr.length>3000)arr.splice(3000);}
const logs=[];addAudit(logs,'批准','审核','员工A','任务X核定4');assert.equal(logs.length,1);assert.equal(logs[0].action,'批准');assert.equal(logs[0].target,'员工A');for(let i=0;i<3010;i++)addAudit(logs,'动作','类别','对象','详情');assert.equal(logs.length,3000);console.log('audit log limit tests passed');
