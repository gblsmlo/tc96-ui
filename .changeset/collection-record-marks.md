---
'@tc96/ui': minor
---

`Collection` takes the favorite and the pin of a record from its definition: `record.favorite` and `record.pin`, each with the boolean `field` that holds it and an optional `when`. The collection adds the actions (in the selection bar of the table, the data grid and the list, in the menu of a kanban card), the Favorites filter in every layout, the texts, and the `marks` each cell and record renderer places after the title. A pinned row stays under the table header and a pinned kanban card at the top of its column. `KanbanView` takes `getRecordPinned`, and `CollectionPinMark` joins `CollectionFavoriteMark`. The app stores both fields.
