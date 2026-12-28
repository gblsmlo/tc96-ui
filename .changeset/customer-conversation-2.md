---
"@tc96/ui": minor
---

`customer-conversation-2` is the inbox of `customer-conversation-1` with panels that collapse. The conversations collapse to a floating dock with the avatar, the channel and the unread count of each one, which still opens them, and the details to a rail with the icon of each tab, which expands them on that tab. A button on each side of the header collapses its panel, and one in the dock or the rail brings it back at the width it had. `listOpen`, `defaultListOpen` and `onListOpenChange`, and the same three for `details`, let the app save the choice; without a value the block keeps it. Below 72rem the header opens the details as the modal preview, and below 56rem it opens the conversations in their sheet.
