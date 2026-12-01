# WorkAssignmentAssistant Fix46

Fix46 focuses on invite sharing compatibility. Invite generation and invite payload format remain unchanged.

- Detect WeChat's embedded browser and avoid calling the incompatible generic Web Share path there.
- For other browsers, attempt system sharing; on failure, fall back to clipboard.
- Clipboard fallback attempts `navigator.clipboard.writeText`, then selection + `document.execCommand('copy')`.
- Failure leaves the invite text visible and instructs manual long-press/copy.
- Updated visible invite panel and script cache query to Fix46.

This is a browser-level fallback improvement; actual iOS/WeChat device behavior still requires device testing.
