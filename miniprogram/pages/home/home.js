const store=require('../../utils/store');
Page({data:{dateText:'',tasks:[],completed:0,total:0},onShow(){const d=store.getData();const tasks=store.decorateTasks(d.tasks||[]);this.setData({dateText:new Date().toLocaleDateString(),tasks,completed:tasks.filter(t=>t.status==='已完成').length,total:tasks.length});}});
