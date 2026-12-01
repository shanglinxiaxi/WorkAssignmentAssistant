# Fix42 Change Log

- Fixed script source mismatch by replacing the stale embedded main script with `<script src="script.js"></script>`.
- This ensures the larger canonical main application code (including newer invitation and member-flow functions) is loaded from one source.
- Existing inline WebRTC, projection, network initialization, sharing, and topology scripts remain in place.
- Validated script syntax and ZIP integrity; browser/device runtime behavior still needs real-device verification.
