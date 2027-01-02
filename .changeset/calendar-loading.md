---
'@tc96/ui': patch
---

A `Collection` in the calendar layout no longer shows the rows of a list while it loads. The area stays empty until the calendar arrives, and the calendar draws its own loading state. `Calendar1` keeps the records it has on screen while `pending`, as `CalendarView` does, and shows skeletons only when the period has none.
