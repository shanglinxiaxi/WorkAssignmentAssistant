const store=require('../../utils/store');
const planEngine=require('../../shared/planEngine');
Page({
 data:{tasks:[],temps:[],pendingEmployees:[],employeeAuthMessage:'',taskName:'',staffing:'1',strategy:'workload_low',mode:'admin_confirm',shift:'all',workPointsEdits:{},preview:null},
 onShow(){this.refresh();this.loadPendingEmployees();},
 refresh(){const d=store.getData();this.setData({tasks:d.tasks||[],temps:d.temporaryWorks||[]});},
 loadPendingEmployees(){if(!wx.cloud||!wx.cloud.callFunction){this.setData({employeeAuthMessage:'云开发尚未启用'});return;}wx.cloud.callFunction({name:'employeeAuth',data:{action:'listPending'}}).then(r=>{const result=r.result||{};if(result.ok)this.setData({pendingEmployees:result.employees||[],employeeAuthMessage:''});else this.setData({employeeAuthMessage:result.message||'无法读取注册申请'});}).catch(err=>this.setData({employeeAuthMessage:err.message||'读取失败'}));},
 reviewEmployee(e){
  const profileId=e.currentTarget.dataset.id;
  const decision=e.currentTarget.dataset.decision;
  wx.showModal({title:decision==='approved'?'批准注册':'退回注册',content:'确定执行该审核操作？',success:res=>{
    if(!res.confirm)return;
    wx.cloud.callFunction({name:'employeeAuth',data:{action:'review',profileId,decision}})
      .then(r=>{const result=r.result||{};if(!result.ok)throw new Error(result.message||'审核失败');wx.showToast({title:'审核完成',icon:'success'});this.loadPendingEmployees();})
      .catch(err=>wx.showModal({title:'操作失败',content:err.message||'请检查云函数部署和管理员配置',showCancel:false}));
  }});
 },
 openReport(){wx.navigateTo({url:'/pages/report/report'});},
 inputTaskName(e){this.setData({taskName:e.detail.value});},
 inputStaffing(e){this.setData({staffing:e.detail.value});},
 changeStrategy(e){this.setData({strategy:e.detail.value});},
 changeMode(e){this.setData({mode:e.detail.value});},
 changeShift(e){this.setData({shift:e.detail.value});},
 previewPlan(){const d=store.getData();const people=d.employees||[];if(!people.length){wx.showToast({title:'当前尚未录入员工，无法计算',icon:'none'});this.setData({preview:null});return;}const result=planEngine.allocate({people,tasks:d.tasks||[],incompatibleTaskPairs:d.incompatibleTaskPairs||[]});this.setData({preview:result});},
 addTask(){const name=this.data.taskName.trim();if(!name){wx.showToast({title:'请填写任务名称',icon:'none'});return;}const count=Math.max(1,parseInt(this.data.staffing,10)||1);const d=store.getData();d.tasks=d.tasks||[];d.tasks.push({id:store.makeId('task'),name,partners:[],status:'待完成',staffing:count,strategy:this.data.strategy,assignmentMode:this.data.mode,shift:this.data.shift,createdAt:new Date().toISOString(),published:false});store.audit(d,'管理员新增任务',name);store.setData(d);this.setData({taskName:'',staffing:'1',shift:'all',preview:null});this.refresh();wx.showToast({title:'任务已新增',icon:'success'});},
 deleteTask(e){const id=e.currentTarget.dataset.id;const d=store.getData();const task=d.tasks.find(x=>x.id===id);if(!task)return;wx.showModal({title:'删除任务',content:'确定删除「'+task.name+'」？',success:r=>{if(!r.confirm)return;d.tasks=d.tasks.filter(x=>x.id!==id);store.audit(d,'管理员删除任务',task.name);store.setData(d);this.refresh();}});},
 approveTask(e){const id=e.currentTarget.dataset.id;const d=store.getData();const task=d.tasks.find(x=>x.id===id);if(!task||task.status!=='待管理员确认')return;task.status='已完成';task.adminConfirmedAt=new Date().toISOString();task.confirmedWorkPoints=Number(task.actualWorkPoints)||0;d.workloadLedger=d.workloadLedger||[];d.workloadLedger.push({id:store.makeId('workload'),taskId:task.id,taskName:task.name,points:task.confirmedWorkPoints,employees:task.partners||[],confirmedAt:task.adminConfirmedAt,source:'task'});store.audit(d,'管理员确认任务完成',task.name+' / 确认工作量 '+task.confirmedWorkPoints);store.setData(d);this.refresh();wx.showToast({title:'已确认完成',icon:'success'});},
 inputTempPoints(e){this.setData({['workPointsEdits.'+e.currentTarget.dataset.id]:e.detail.value});},
 approveTemp(e){const id=e.currentTarget.dataset.id;const d=store.getData();const item=(d.temporaryWorks||[]).find(x=>x.id===id);if(!item)return;const edit=this.data.workPointsEdits[id];if(edit!==undefined)item.points=Math.max(0,Number(edit)||0);item.status='已批准';item.approvedAt=new Date().toISOString();store.audit(d,'管理员批准临时工作',item.name+' / 工作量 '+item.points);store.setData(d);this.refresh();wx.showToast({title:'已批准',icon:'success'});},
 rejectTemp(e){const id=e.currentTarget.dataset.id;const d=store.getData();const item=(d.temporaryWorks||[]).find(x=>x.id===id);if(!item)return;item.status='已退回';item.reviewedAt=new Date().toISOString();store.audit(d,'管理员退回临时工作',item.name);store.setData(d);this.refresh();},
 clearDemo(){wx.showModal({title:'清空本机演示数据',content:'这将清除当前设备上的任务和临时工作记录，无法恢复。',success:r=>{if(!r.confirm)return;const d=store.getData();d.tasks=[];d.temporaryWorks=[];store.audit(d,'管理员清空演示数据','任务和临时工作记录');store.setData(d);this.refresh();}});}
});
