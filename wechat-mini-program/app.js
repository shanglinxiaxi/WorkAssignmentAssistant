App({
  globalData: { cloudReady: false, user: null },
  onLaunch() {
    // Cloud initialization is intentionally deferred until the owner configures
    // their WeChat Cloud environment ID. Never ship a fake environment ID.
  }
});
