# WorkAssignmentAssistant Fix49

Fix49 continues from the actual Fix48 project.

- Adds a direct new-member join URL generated from the signed invite JSON package, encoded into the URL fragment (`#join?invite=...`).
- Opening the URL auto-opens the standalone join page and pre-fills the invite package.
- Corrects standalone invite acceptance wiring: copies standalone name/package into the existing core form, awaits validation, and copies the generated join request back into the standalone page.
- Corrects standalone request copy fallback when Clipboard API is absent.
- Corrects finalization wiring to await join completion and save the same-device employee shortcut only after member authorization is added.
- Employee shortcut is invalidated if the employee is no longer an active member of the stored chain.
- Keeps the manual JSON invite package as fallback.

## User flow
### Administrator
1. Open Administrator workspace.
2. Generate invite (default 7 days).
3. Generate newcomer direct link.
4. Copy link and send it to the newcomer.
5. Receive join-request package; paste into administrator approval section and approve.
6. Copy approval package and send back.

### New employee
1. Open direct link; join page and invite package are prefilled.
2. Enter name and validate invite.
3. Copy join request package and send to administrator.
4. Paste administrator approval package and finalize.
5. After successful join, a same-device shortcut is saved and employee workbench opens.

### Daily employee use
Open the same fixed website or installed home-screen icon, choose Employee Workbench. A valid saved shortcut reuses local identity. If no shortcut exists, user confirms the selected employee identity for this device.

## Limitations
- This is still local-first browser prototype, not actual cloud/P2P sync.
- Link carries the signed invitation JSON; the invite itself expires according to its signed expiry (7 days default). URL remains technically shareable after expiration but cannot pass validation.
- Browser local storage may be lost if site data is cleared or browser/device changes.
- Desktop shortcut/PWA installation is browser-dependent and requires HTTPS.
