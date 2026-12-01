# WorkAssignmentAssistant Fix41 — Generic New-member Invitation

## Changes
- Replaces employee-picker invitations with generic chain invitations; no pre-created employee record is required on the inviter device.
- Signed invitation format is `WAA_MEMBER_INVITE_V2`, including chain ID/name, issuer, expiry, nonce and signature.
- Recipient enters a name, pastes the invitation, and accepts. A missing chain is created locally and a new local staff profile is created and added to that chain.
- Keeps the old invitation package acceptance area accessible only in the “Accept invitation” disclosure, but legacy V1 invitations are not accepted for cross-device onboarding.
- Copy and native share are available.

## Important limitations
This is still a local browser prototype. The invitation can be transferred between devices, but accepting it only creates the chain/member locally on the recipient device. It does not notify or update the inviter's device, nor does it establish a real P2P/WebRTC connection or synchronize business data. A backend-free real peer sync requires exchanging connection signaling and implementing peer event replication.
