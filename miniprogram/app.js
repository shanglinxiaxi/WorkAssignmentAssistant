const config = require('./config');
App({
  globalData: { demoMode: true, employeeName: '', cloudReady: false, cloudConfigured: false },
  onLaunch() {
    const configured = Boolean(config.CLOUD_ENABLED && config.CLOUD_ENV_ID && config.CLOUD_ENV_ID !== 'YOUR_CLOUD_ENV_ID');
    this.globalData.cloudConfigured = configured;
    if (configured && wx.cloud && wx.cloud.init) {
      try {
        wx.cloud.init({ env: config.CLOUD_ENV_ID, traceUser: true });
        this.globalData.cloudReady = true;
        this.globalData.demoMode = false;
      } catch (e) {
        this.globalData.cloudReady = false;
        console.warn('Cloud initialization failed; running local demo mode.', e);
      }
    }
    const seed = wx.getStorageSync('workAssistantMiniData');
    if (!seed) wx.setStorageSync('workAssistantMiniData', {
      tasks: [{id:'t1',name:'抽样',partners:['李某','王某'],status:'待完成',points:0,participationConfirmed:false,completionConfirmed:false}],
      temporaryWorks: [], attendance: {todayStatus:'normal',tomorrowStatus:'normal',todayRest:false,tomorrowRest:false},
      notices: ['当前为本机演示数据；正式多人使用需完成云端配置与部署。']
    });
  }
});
