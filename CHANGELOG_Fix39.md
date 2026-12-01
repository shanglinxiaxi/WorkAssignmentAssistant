# Fix39 - Mobile decentralized network usability

## Implemented
- Passive peer-directory exchange over an already established WebRTC DataChannel.
- Directory records include node id, label, chain ids, discovery source, and last-seen timestamp.
- Online/offline, page visibility, and browser network-type monitoring.
- Network/page resume triggers a lightweight directory exchange and incremental manifest sync when a DataChannel is already open.
- Connection state changes are logged; closed channels retain the durable sync queue and show that signaling is required to reconnect.

## Important limitations
- This is not automatic nearby-device discovery. Web browsers cannot generally scan arbitrary peers on the Internet without a bootstrap/signaling mechanism.
- Directory-only peers are not directly connectable and are not marked live.
- The current implementation still supports one active WebRTC PeerConnection/DataChannel at a time; true simultaneous multi-path mesh routing is not implemented in Fix39.
- Network-change events do not recreate a PeerConnection by themselves; the browser needs fresh signaling when the connection is lost.
- Background sync is not guaranteed when a mobile browser is suspended or closed.

## Fix40
- Simplified member invitation UX and removed duplicated invitation panels/IDs.
- Added direct share (Web Share API) with clipboard fallback.
- Moved manual JSON acceptance to an advanced disclosure.
- New-device one-click onboarding remains a future backend/peer-protocol task; current invite requires matching local chain/staff records.
