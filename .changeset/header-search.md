---
'@tc96/ui': minor
---

`AppShellSearch` and `NavbarSearch` download their dialog when the button is hovered or focused, or when the shortcut is pressed: a full shell is 9 KB smaller with gzip. The hint shows `Ctrl K` outside Apple devices, where it always said `⌘ K`, and a screen reader now hears the shortcut from the button instead of the keys beside it.
