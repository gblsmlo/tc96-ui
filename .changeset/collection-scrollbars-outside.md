---
"@tc96/ui": patch
---

The scrollbars of `Collection` no longer cover the content: outside the frame in the table, the data grid and the list, and in a space of their own in the gallery, the kanban and the month of the calendar. The grid of `GalleryView` keeps 8px of inner space, so the shadow of the cards is not clipped at the edge.
