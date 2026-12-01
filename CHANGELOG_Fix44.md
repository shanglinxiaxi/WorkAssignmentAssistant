# Fix44

- Added the missing `canonicalInvitePayload()` serializer. It produces the same canonical payload for invitation signing and verification by removing the signature field before JSON serialization.
- Removed duplicate inline `shareMemberInvite()` implementation from `index.html`; the external `script.js` version is the single implementation.
- Updated invitation card version label to Fix44.
- Static checks: JavaScript syntax, extracted inline JavaScript syntax, ZIP integrity.
- Not yet verified on a live mobile browser or across two devices.
