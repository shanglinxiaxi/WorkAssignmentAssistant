# WorkAssignmentAssistant Web MVP — Fix38

Fix38 is a mobile-first usability pass on the decentralized P2P connection workflow.


## What changed
- A short three-step phone pairing guide.
- System share sheet for generated SDP text (Web Share API), with clipboard fallback.
- Smaller connection textareas and streamlined labels.
- Existing WebRTC DataChannel incremental event sync, event validation, persistent sync queue, topology snapshot, and business workflow remain included.

## Pairing limitation
This version still requires manual signaling exchange: Device A generates an invite, Device B imports it and generates an answer, and Device A imports that answer. The share sheet makes exchanging the text easier but does not replace signaling infrastructure. WebRTC direct connection may fail depending on network/NAT/firewall conditions. The page cannot guarantee background sync while closed or suspended.

## Architecture constraint
No central business server or central business database. Nodes keep local data and exchange event records when a peer connection is established. Pairing records are not proof of live connectivity.


## Fix46
Invite sharing compatibility and clipboard fallback. See `README_Fix46.md`.
