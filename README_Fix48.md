# WorkAssignmentAssistant Fix48

Fix48 adds a home entry, standalone newcomer join page, and persistent same-device employee shortcut.

- Home entry: Administrator workspace / Employee workbench / New member join.
- New member page: invite package input, name, request generation, approval package, finalize join.
- Employee shortcut: stores local employee ID and chain ID in this browser; reuses it for daily entry.
- PWA shell: manifest and service worker for home-screen install/offline shell cache.
- Script cache tag bumped to `fix48`.

## Limitations
This is a local browser prototype. Identity shortcut is local storage, not authentication. Cross-device joining still exchanges JSON packages. No real cloud or P2P sync is added. PWA installation requires HTTPS and supported browser. Invite duration selection remains the existing 1/7/30 day selector (7 days default); approval-package expiry and auto-cleanup are not added in this release.
