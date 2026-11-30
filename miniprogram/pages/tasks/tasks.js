const store=require('../../utils/store');
Page({
 data:{tasks:[],workPointsDraft:{},workNotesDraft:{}},
 onShow(){this.refresh();},
 refresh(){const d=store.getData();this.setData({tasks:store.decorateTasks(d.tasks||[])});},
 inputPoints(e){const id=e.currentTarget.dataset.id;this.setData({['workPointsDraft.'+id]:e.detail.value});},
 inputNote(e){const id=e.currentTarget.dataset.id;this.setData({['workNotesDraft.'+id]:e.detail.value});},
 completeTask(e){
  const id=e.currentTarget.dataset.id;const d=store.getData();const t=(d.tasks||[]).find(x=>x.id===id);
  if(!t||t.status!=='待完成')return;
  const raw=this.data.workPointsDraft[id];
  const points=raw===undefined?(Number(t.defaultWorkPoints)||1):Number(raw);
  if(!Number.isFinite(points)||points<0){wx.showToast({title:'工作量必须为0或正数',icon:'none'});return;}
  t.status='待管理员确认';t.submittedAt=new Date().toISOString();t.actualWorkPoints=points;t.workNote=(this.data.workNotesDraft[id]||'').trim();
  store.audit(d,'员工提交完成',t.name+' / 工作量 '+points);store.setData(d);this.refresh();
  wx.showToast({title:'已提交，等待确认',icon:'success'});
 }
});
