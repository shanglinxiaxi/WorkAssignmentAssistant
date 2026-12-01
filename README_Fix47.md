# WorkAssignmentAssistant Fix47
Member invitation delivery now uses copy-and-paste instead of the system Web Share API, because the iOS share sheet's WeChat target rejected this payload as unsupported.
1. Generate the invitation.
2. Tap **复制后发微信**.
3. Open WeChat, enter the target chat, long-press the message input and paste.
The invitation remains visible if copying fails. This is not an automated WeChat share integration.
