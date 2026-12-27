---
"@tc96/ui": minor
---

**Breaking.** A row of `ActivityFeed` has one `…` menu and one icon:

- `renderTrailing` left: pass the commands in `entryActions` and handle them in `onEntryAction`, with the name of the menu in `labels.entryActions`. `details.trigger` gives the button back, to return the focus to it.
- `renderLeading` left, and `ActivityItem` takes `icon` or `person` in place of `leading`: an icon is drawn in a rounded `IconFrame` of size `xs`, a person as an `Avatar` of the same 24px, with `imageUrl` or the initials. A row has no input. The leading track of `ActivityItem` and `ActivityComposer` is 24px in place of 32px, so pass the avatar of the composer in 24px.
- `brands` draws the brand of a connector, an `@thesvg/icons` module by connector id, in the frame of its rows.

`RecordGroupActionMenu` takes `triggerRef` and `selectOnClose`, which calls `onSelect` after the menu closed. In the blocks, the actions of an activity row are in its menu and the comment field of the record pages has the format of the default `Composer`.
