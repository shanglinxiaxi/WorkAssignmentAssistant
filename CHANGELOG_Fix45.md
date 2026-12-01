# Fix45

- Added cache-busting query parameter to the external JavaScript script reference (`script.js?v=fix45`) to reduce stale-script loading after deployment.
- Updated the invitation card version label to Fix45 for visual deployment verification.
- Fix44's `canonicalInvitePayload()` remains in place; this release does not change invitation signature logic.
- Validation: ZIP integrity and JavaScript syntax checks performed locally. Live browser and cross-device tests remain pending.
