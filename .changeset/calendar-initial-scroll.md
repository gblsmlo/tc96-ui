---
'@tc96/ui': minor
---

`CalendarView`, the calendar layout of `Collection` and `Calendar1` take `initialScroll`: the hour where the day and the week open, or `now`, one hour before the current time. Without it they still open at 07:00. `CalendarTimeGrid` takes `initialScrollHour`.
