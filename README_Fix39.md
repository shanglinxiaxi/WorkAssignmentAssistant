# WorkAssignmentAssistant Web MVP — Fix39

Mobile-first, local-first, decentralized work collaboration prototype.


## Fix39
- Passive peer directory sharing over an established peer connection
- Mobile connectivity and page visibility status panel
- Sync refresh when connectivity/page returns, only if a live DataChannel is available
- Connection lifecycle diagnostics and queue-preserving disconnect status

## Setup
Open `index.html` in a modern browser. For WebRTC, browsers generally require a secure context (HTTPS or localhost).

## Current limitations
No business server or central business database is included. WebRTC signaling remains manual. Peer directory exchange is passive (via an already-connected peer), not nearby or global automatic discovery. Only one active PeerConnection is supported at a time. True multipath relay and reconnect without signaling are not implemented yet. Mobile background synchronization is not guaranteed.

## Fix40 — 简化成员邀请入口
- 将重复的成员邀请卡片清理为单一邀请入口，避免重复 HTML ID。
- 入口文字改为普通用户易理解的“邀请成员 / 生成邀请 / 复制邀请 / 直接分享”。
- JSON 粘贴验证流程移入“高级”折叠区，普通员工无需接触。
- 新增 Web Share API 分享按钮；不支持系统分享时提供复制回退。
- **边界说明：** 当前本地演示的签名邀请仍绑定已有员工与链条记录，陌生设备自动创建档案、入链和跨设备身份同步尚未实现；界面不会将其假称为已完成。
