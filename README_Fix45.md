# WorkAssignmentAssistant Web MVP — Fix45

Fix45 is a deployment/cache consistency patch based on Fix44.

## Changes
- Script URL uses `script.js?v=fix45` to request a fresh JavaScript resource after deployment.
- Invitation card label updated to Fix45 so the deployed page can be visually checked.
- The Fix44 invitation serializer fix is retained.

## Verification limits
- Package and static syntax checks can be performed locally.
- Live GitHub Pages deployment, mobile browser cache behavior, and two-device invitation flow have not been verified in this package step.
