---
"@tc96/ui": minor
---

`customer-conversation-2` is the inbox of `customer-conversation-1` with panels the person can put away: a button at the start of the header of the conversation hides or shows the conversations, one at its end hides or shows the details, and the open conversation takes the space. Each panel keeps its width for when it returns. `listOpen`, `defaultListOpen` and `onListOpenChange`, and the same three for `details`, let the app save the choice; without a value the block keeps it. Below 72rem the button of the details opens the modal preview, and below 56rem the button of the conversations opens their sheet.
