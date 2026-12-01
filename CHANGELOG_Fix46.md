# Fix46 Changelog

- Fixed direct-share fallback behavior for invite packages.
- Detects WeChat embedded browser and uses copy-first fallback instead of generic system share.
- Non-WeChat browsers still try `navigator.share`; failures fall back to copy.
- Added clipboard API and legacy selection-copy fallback.
- Bumped cache-busting script URL and invite card label to Fix46.
- Invite generation/signature/acceptance flow unchanged.
