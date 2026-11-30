const store=require('../../utils/store');
Page({data:{tasks:[],notice:''},onShow(){const d=store.getData();this.setData({tasks:store.decorateTasks(d.tasks||[]),notice:(d.notices||[])[0]||''});}});
