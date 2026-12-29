---
'@tc96/ui': minor
---

`Collection` takes the favorite and the pin of a record from its definition: `record.favorite` and `record.pin`, each with the boolean `field` that holds it and an optional `when`. The collection adds the actions (in the selection bar of the table, the data grid and the list, before More actions, and in the menu of a kanban or gallery card), the Favorites view at the end of the view switcher (`state.view` is `'favorite'`, with `counts.favorite`; a definition without fixed views gets a Favorites filter in the display menu instead), the texts, and the `marks` each cell and record renderer places after the title. A pinned row stays under the table header, a pinned kanban card at the top of its column and a pinned gallery card in the first cells of the grid. `KanbanView` and `GalleryView` take `getRecordPinned`, and `CollectionPinMark` joins `CollectionFavoriteMark`. The app stores both fields.
