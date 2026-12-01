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
