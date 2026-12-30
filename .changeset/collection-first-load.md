---
'@tc96/ui': minor
---

A `Collection` downloads the dialogs of the sub-records only when someone opens them. A screen without sub-records no longer carries the checklist, the record dialog and the libraries under them: 55 KB less with gzip.

The skeletons of the data grid and of the calendar load with their layout, 16 KB less with gzip on every other screen.

`DataTable`, `DataGrid` and `Collection` download the drag library only when their rows can be reordered, 42 KB less with gzip on the others. The drag handles are disabled until it arrives.
