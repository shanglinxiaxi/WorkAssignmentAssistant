Page({
  data: { name: '', employeeCode: '', department: '', submitting: false, statusMessage: '' },
  inputName(e) { this.setData({ name: e.detail.value.trim() }); },
  inputCode(e) { this.setData({ employeeCode: e.detail.value.trim() }); },
  inputDepartment(e) { this.setData({ department: e.detail.value.trim() }); },
  submitRegistration() {
    const name = this.data.name.trim();
    const employeeCode = this.data.employeeCode.trim();
    const department = this.data.department.trim();
    if (!name || !employeeCode) return wx.showToast({ title: '姓名和工号必填', icon: 'none' });
    if (name.length > 30 || employeeCode.length > 40 || department.length > 60) return wx.showToast({ title: '输入内容过长', icon: 'none' });
    if (!wx.cloud || !wx.cloud.callFunction) return wx.showModal({ title: '尚未启用云端注册', content: '注册需要连接微信云开发。当前本地演示版不能安全保存员工注册。', showCancel: false });
    this.setData({ submitting: true, statusMessage: '' });
    wx.cloud.callFunction({ name: 'employeeAuth', data: { action: 'register', name, employeeCode, department } })
      .then(res => {
        const result = res.result || {};
        if (!result.ok) throw new Error(result.message || '注册失败');
        this.setData({ statusMessage: result.status === 'pending' ? '注册申请已提交，请等待管理员审核。' : '注册资料已更新。' });
        wx.showModal({ title: '提交成功', content: this.data.statusMessage, showCancel: false, success: () => wx.navigateBack() });
      })
      .catch(err => wx.showModal({ title: '注册未完成', content: err.message || '云端注册失败，请稍后重试。', showCancel: false }))
      .finally(() => this.setData({ submitting: false }));
  }
});
