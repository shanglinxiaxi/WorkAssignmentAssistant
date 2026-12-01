# Fix38 — Mobile-first practical node pairing

- Refocused the P2P panel for phone users with concise three-step pairing instructions.
- Added a system-share action for SDP signaling payloads using the Web Share API, with clipboard fallback when available.
- Reduced panel copy and controls for smaller screens; retained manual paste as the universal fallback.
- Clarifies limitations: SDP exchange is still manual, direct WebRTC may be blocked by network conditions, and closed/suspended mobile pages do not provide guaranteed background sync.
- No central business server, background-service claims, or fabricated online/discovery states added.


## Fix42
- Fixed HTML-to-JavaScript linkage: the main application now loads the canonical external `script.js` file.


## Fix46
Invite direct-share fallback, WeChat detection, clipboard fallback, cache-busting and UI version bump.
