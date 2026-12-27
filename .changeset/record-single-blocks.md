---
"@tc96/ui": minor
---

Five blocks draw the page of one record on `SingleShell`: `record-single-legal-1` (lawsuit), `record-single-leads-1`, `record-single-contacts-1` (person), `record-single-contacts-2` (company) and `record-single-tasks-1`. The overview shows the properties and, under a line, the content of the record, what waits for the user, with the recommended commands in a menu, and the latest activity, closed at first, and documents and money stay closed in the sidebar. Each of them, and the agenda, opens as a page of its own. The activity reads as a conversation: what is new since `activitySeenAt` has its own group, updates between comments fold and `onReply` answers a comment inside its thread. In the lawsuit the court and the team share one activity, and a publication opens beside it with its whole text. `tc96 add legal-1` also installs `record-single-legal-1`.
