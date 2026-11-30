const KEY='workAssistantMiniData';
function defaultData(){return {tasks:[],temporaryWorks:[],attendance:{todayRest:false,tomorrowRest:false},notices:[],employees:[],period:{start:'',end:''},auditLog:[],workloadLedger:[]};}
function getData(){const saved=wx.getStorageSync(KEY);return saved?Object.assign(defaultData(),saved,{attendance:Object.assign(defaultData().attendance,saved.attendance||{}),period:Object.assign(defaultData().period,saved.period||{}),auditLog:saved.auditLog||[],workloadLedger:saved.workloadLedger||[]}):defaultData();}
function setData(data){wx.setStorageSync(KEY,data);}
function makeId(prefix){return prefix+'_'+Date.now()+'_'+Math.floor(Math.random()*10000);}
function audit(data,action,detail){data.auditLog=data.auditLog||[];data.auditLog.unshift({id:makeId('audit'),action,detail,at:new Date().toISOString()});}
function decorateTasks(tasks){return (tasks||[]).map(t=>Object.assign({},t,{partnersText:Array.isArray(t.partners)?t.partners.join('、'):(t.partners||'')}));}
module.exports={getData,setData,makeId,audit,decorateTasks};
