# Fix47
- Replaced invite Direct Share action with an explicit copy-then-send flow for WeChat compatibility.
- Removed `navigator.share()` from the member-invite action.
- Clipboard fallback: Clipboard API, then `document.execCommand('copy')`, then manual-selection guidance. Invite text remains in the field.
- No changes to invite creation, signature, acceptance, or approval workflow.
- Mobile real-world testing is still required.
