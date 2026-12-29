---
'@tc96/ui': minor
---

**Breaking:** the gallery has no selection. In `Collection`, a gallery renderer no longer gets `onSelectedChange`, `selected` is always `false` and the selection bar is not drawn; the menu of each card (`rowMenu`) offers every action, those with `on: 'selection'` included, so a gallery card must place `rowMenu`. `GalleryView` no longer draws a ring around a card with `data-state="selected"`. The cards of `documents-1` and `documents-2` lose the select box, and `documents2Definition` no longer sets `selection`.
