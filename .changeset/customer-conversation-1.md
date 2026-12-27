---
"@tc96/ui": minor
---

`customer-conversation-1` is the inbox of a support team that answers customers on several channels: the conversations with their views, filter and sort, the open conversation with its messages, system events and private notes, a composer that replies or adds a note from a menu inside its box, and a fixed panel with the contact, the conversation and the previous conversations in tabs. Below 72rem the panel opens as the modal preview, and below 56rem the list opens in a sheet. `RecordPreviewContent` draws a `defineRecordPreview` schema, in tabs or groups, with no sheet, for a panel that stays beside the content; `RecordPreviewView` mounts it and keeps its props.
