---
"@tc96/ui": minor
---

`ActivityFeed` reads as a conversation: `seenAt` puts what is new in its own group, with the count beside the title and `onMarkRead` as the button that clears it, and `foldUpdates` folds the updates between comments into one line. `viewerId` leaves out what the reader did, `renderReply` draws the field of an answer inside its thread, and a comment takes `pending` while it is being sent. The texts come from the new labels `unread`, `unreadCount`, `markRead`, `updates` and `sending`.
