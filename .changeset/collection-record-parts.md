---
'@tc96/ui': minor
---

`Collection` now has the parts of a record: `CollectionTitle` for the title cell, `CollectionListRow` for the list and `CollectionCard` for the kanban and the gallery. The last two take the props of a record renderer as they come, so `records: { gallery: CollectionCard, kanban: CollectionCard, list: CollectionListRow }` draws a whole screen without a component of your own; `caption`, `leading`, `footer` and `media` add what your record has.

Every record renderer also receives `title`, `openLabel`, `selectLabel`, `layout` and `onOpen`, which is set only on a record that opens.

The data blocks are drawn with these parts. A record without `onAction` no longer shows a control that opens nothing, a card shows that its record is selected, and the list of `Crm2` shows the marks of a record.
