---
"@tc96/ui": minor
---

`ActivityFeed` reads as a conversation: `seenAt` counts what is new beside the title. `onMarkRead` is the command of the header menu that clears it, before "Clear filters", and `onMarkEntryRead`, with `readIds`, the command in the `…` menu of each new entry; `foldUpdates` folds the updates between comments into one line. `viewerId` leaves out what the reader did, `renderReply` draws the field of an answer inside its thread, and a comment takes `pending` while it is being sent. The texts come from the new labels `unreadCount`, `markRead`, `markEntryRead`, `updates` and `sending`.
