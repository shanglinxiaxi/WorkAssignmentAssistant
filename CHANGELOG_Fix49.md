# Fix49
- Add generated direct newcomer link containing the signed invitation package in the URL fragment.
- Auto-open newcomer join page and prefill invitation when link is opened.
- Fix standalone acceptance flow by bridging to core invite validation inputs and awaiting generated request output.
- Fix standalone request-copy fallback for browsers without Clipboard API.
- Await final approval processing and save employee shortcut only after member authorization is added.
- Validate employee shortcut against chain membership and active lifecycle.
- Remove legacy direct system-share button from invite card; retain JSON package as manual fallback.
- Bump app labels, JS cache query, and service-worker shell cache to Fix49.
